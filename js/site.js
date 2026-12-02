(function () {
  // An `unload` listener opts this page out of the back/forward cache, so
  // the browser always re-navigates (and replays the CSS crossfade) on
  // back/forward instead of silently restoring an already-rendered page.
  window.addEventListener("unload", () => {});

  const SITE = window.SITE;
  const TYPES = { project: "Projects", writing: "Writing", media: "Media", link: "External Links" };
  // The Archive's main filter: each entry's `category` field is one of these.
  const CATEGORIES = { academic: "Academic and Professional Development", creative: "Creative", personal: "Personal" };
  const entries = [...window.ENTRIES].sort((a, b) => b.date.localeCompare(a.date));
  // Entries listed in another entry's `children` (a "folder") are nested
  // inside that folder's own page instead of appearing at the top level.
  const childIds = new Set(entries.flatMap((e) => e.children || []));

  const $ = (sel) => document.querySelector(sel);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fmt = (d) =>
    new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  // Link entries without a body go straight to the outside URL.
  const isExternal = (e) => e.type === "link" && !e.body;
  const href = (e) => (isExternal(e) ? e.url : `entry.html?id=${encodeURIComponent(e.id)}`);
  const linkAttrs = (e) => (isExternal(e) ? ' target="_blank" rel="noopener"' : "");
  const arrow = (e) => (isExternal(e) ? ' <span class="ext" aria-hidden="true">↗</span>' : "");

  // ── Shared chrome ──────────────────────────────────────────
  document.querySelectorAll("[data-site-name]").forEach((el) => (el.textContent = SITE.name));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach((a) => {
    if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
  });

  // ── Home: full-screen photo slideshow + featured list ───────
  function home() {
    const [first, ...rest] = SITE.name.split(" ");
    $("#name").innerHTML = `<span>${esc(first)}</span><span>${esc(rest.join(" "))}</span>`;

    $("#work").innerHTML = entries
      .filter((e) => e.featured)
      .map(
        (e) => `<li><a class="dim" href="${esc(href(e))}"${linkAttrs(e)}>
          <span class="w-title">${esc(e.title)}</span>
          <span class="w-meta">${TYPES[e.type]}</span>
          <span class="w-year">${e.date.slice(0, 4)}</span>
        </a></li>`
      )
      .join("");

    slideshow($("#stage"), SITE.photos || []);
  }

  const HOLD = 5000; // time between photos; the fade length lives in the CSS
  const FADE = 2000;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const load = (src, fetchPriority = "low") =>
    new Promise((resolve) => {
      const img = new Image();
      img.alt = "";
      img.fetchPriority = fetchPriority;
      img.onload = img.onerror = () => resolve(img);
      img.src = src;
    });

  function shuffled(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Photos are dealt like a deck: each one shows once before any repeats.
  // The deck and position are remembered in this browser, so a reload
  // carries on with unseen photos instead of starting over.
  function makeDeck(photos) {
    const KEY = "home-photos";
    const deal = (avoid) => {
      if (!SITE.shuffle) return [...photos];
      const order = shuffled(photos);
      if (order.length > 1 && order[0] === avoid) order.push(order.shift()); // no back-to-back repeat between rounds
      return order;
    };

    let state = null;
    try {
      state = JSON.parse(localStorage.getItem(KEY));
    } catch {}
    const valid =
      state &&
      Array.isArray(state.order) &&
      state.order.length === photos.length &&
      photos.every((p) => state.order.includes(p)) &&
      Number.isInteger(state.pos) &&
      state.pos >= 0;
    if (!valid) state = { order: deal(), pos: 0 }; // first visit, or the photo list changed

    return () => {
      if (state.pos >= state.order.length) state = { order: deal(state.order[state.order.length - 1]), pos: 0 };
      const src = state.order[state.pos++];
      const saved = JSON.stringify(state);
      // Only mark a photo as seen once it's actually on screen.
      return { src, seen: () => { try { localStorage.setItem(KEY, saved); } catch {} } };
    };
  }

  // Only the photo on screen and the next one are ever loaded.
  async function slideshow(stage, photos) {
    if (!photos.length) return;
    const draw = makeDeck(photos);
    let current = null;
    let card = draw();
    let next = load(card.src, "high");
    for (;;) {
      const img = await next;
      const shown = card;
      card = draw();
      next = load(card.src);
      if (img.naturalWidth) {
        stage.append(img); // newest sits on top and fades in over the last
        img.getBoundingClientRect(); // commit opacity 0 so the fade runs
        img.classList.add("active");
        const old = current;
        if (old) setTimeout(() => old.remove(), FADE);
        current = img;
        shown.seen();
      }
      if (photos.length === 1) return;
      await Promise.all([next, wait(HOLD)]);
    }
  }

  // ── Archive: thumbnail grid by year, with filters ──────────
  function tile(e, imageAttributes = () => 'loading="lazy"') {
    const thumb = e.thumb || e.image;
    return `<li><a href="${esc(href(e))}"${linkAttrs(e)}>
      <div class="thumb">${
        thumb ? `<img src="${esc(thumb)}" alt="" ${imageAttributes()}>` : `<span class="thumb-text">${esc(e.title)}</span>`
      }</div>
      <p class="t-title">${esc(e.title)}${arrow(e)}</p>
      <p class="t-meta">${e.date.slice(0, 4)}</p>
    </a></li>`;
  }

  function archive() {
    const params = new URLSearchParams(location.search);
    const state = { cat: params.get("cat") || "", tag: params.get("tag") || "", q: params.get("q") || "" };
    const search = $("#search");
    search.value = state.q;
    let bookRotationTimer = null;

    const filter = (label, key, value, count) =>
      `<button type="button" class="filter dim" aria-pressed="${state[key] === value}" data-key="${key}" data-value="${esc(value)}">${esc(
        label
      )}${count != null ? `<sup>${count}</sup>` : ""}</button>`;

    function draw() {
      $("#types").innerHTML = Object.entries(CATEGORIES)
        .map(([k, label]) => filter(label, "cat", k, entries.filter((e) => e.category === k).length))
        .join("");

      const q = state.q.toLowerCase();
      const list = entries.filter(
        (e) =>
          !childIds.has(e.id) &&
          (!state.cat || e.category === state.cat) &&
          (!state.tag || (e.tags || []).includes(state.tag)) &&
          (!q || [e.title, e.summary, ...(e.tags || [])].join(" ").toLowerCase().includes(q))
      );
      $("#count").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
      let firstArchiveImage = true;
      const archiveImageAttributes = () => {
        if (firstArchiveImage) {
          firstArchiveImage = false;
          return 'loading="lazy" fetchpriority="high"';
        }
        return 'loading="lazy"';
      };
      const archiveTile = (e) => tile(e, archiveImageAttributes);

      // Group by `section` when an entry has one (e.g. "Modeling"), otherwise
      // by its type (Project/Writing/Media/External Link). Within a section,
      // entries can further nest under a `subsection` (e.g. "Photos"). Groups
      // are ordered by their most recent entry — `list` is already
      // newest-first, so each group's first item, as it's collected, is that
      // group's newest.
      const byDate = (bucket, keys) => keys.sort((a, b) => bucket[b][0].date.localeCompare(bucket[a][0].date));
      const groups = {};
      list.forEach((e) => (groups[e.section || TYPES[e.type]] ||= []).push(e));

      const bookFeature = (items) => `
        <div class="book-feature" aria-label="Books I have read">
          <div class="book-track">
            ${[...items, ...items].map((e) => `
              <article class="book-card">
                <a href="${esc(href(e))}"${linkAttrs(e)}>
                  <div class="book-cover">${e.thumb || e.image ? `<img src="${esc(e.thumb || e.image)}" alt="${esc(e.title)} cover" ${archiveImageAttributes()}>` : `<span class="book-cover-placeholder">${esc(e.title)}<span>${esc(e.author || "")}</span></span>`}</div>
                  <div class="book-details">
                    <h3>${esc(e.title)}</h3>
                    ${e.subtitle ? `<p class="book-subtitle">${esc(e.subtitle)}</p>` : ""}
                    ${e.author ? `<p class="book-author">${esc(e.author)}</p>` : ""}
                  </div>
                </a>
              </article>
            `).join("")}
          </div>
        </div>
      `;

      const section = (items, name) => {
        if (name === "Books") return bookFeature(items);
        const plain = items.filter((e) => !e.subsection);
        const subs = {};
        items.forEach((e) => e.subsection && (subs[e.subsection] ||= []).push(e));
        return `
          ${plain.length ? `<ul class="grid">${plain.map(archiveTile).join("")}</ul>` : ""}
          ${byDate(subs, Object.keys(subs))
            .map((s) => `<h3 class="subgroup-label">${esc(s)}</h3><ul class="grid">${subs[s].map(archiveTile).join("")}</ul>`)
            .join("")}
        `;
      };

      const groupKeys = byDate(groups, Object.keys(groups));
      const groupPriority = (name) => (name === TYPES.writing ? 0 : name === "Books" ? 1 : 2);
      groupKeys.sort((a, b) => {
        const priorityDifference = groupPriority(a) - groupPriority(b);
        if (priorityDifference) return priorityDifference;
        if (groupPriority(a) < 2) return 0;
        if (a === TYPES.link) return 1;
        if (b === TYPES.link) return -1;
        return 0;
      });

      $("#list").innerHTML = list.length
        ? groupKeys
            .map((g) => `<section><h2 class="group-label">${esc(g)}</h2>${section(groups[g], g)}</section>`)
            .join("")
        : `<p class="empty">Nothing matches. <button type="button" class="filter" id="reset"><u>Clear filters</u></button></p>`;

      if (bookRotationTimer) clearInterval(bookRotationTimer);
      bookRotationTimer = null;
      document.querySelectorAll(".book-feature").forEach((feature) => {
        const track = feature.querySelector(".book-track");
        const cards = [...feature.querySelectorAll(".book-card")];
        const originalCount = cards.length / 2;
        if (originalCount < 2) return;
        let active = 0;
        const move = () => {
          const step = cards[0].getBoundingClientRect().width + 20;
          active += 1;
          track.style.transform = `translateX(${-active * step}px)`;
          if (active >= originalCount) {
            setTimeout(() => {
              track.style.transition = "none";
              active = 0;
              track.style.transform = "translateX(0)";
              requestAnimationFrame(() => requestAnimationFrame(() => {
                track.style.transition = "transform 0.8s ease";
              }));
            }, 800);
          }
        };
        bookRotationTimer = setInterval(move, 3500);
      });
    }

    function update() {
      const p = new URLSearchParams();
      for (const k in state) if (state[k]) p.set(k, state[k]);
      history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
      draw();
    }

    document.addEventListener("click", (ev) => {
      if (ev.target.closest("#reset")) {
        state.cat = state.tag = state.q = "";
        search.value = "";
        return update();
      }
      const b = ev.target.closest(".filter[data-key]");
      if (!b) return;
      const { key, value } = b.dataset;
      state[key] = state[key] === value ? "" : value; // click an active filter again to clear it
      update();
    });
    search.addEventListener("input", () => {
      state.q = search.value.trim();
      update();
    });
    draw();
  }

  // ── Single entry ───────────────────────────────────────────
  function entry() {
    const id = new URLSearchParams(location.search).get("id");
    const i = entries.findIndex((e) => e.id === id);
    const e = entries[i];
    const el = $("#entry");
    if (!e) {
      el.innerHTML = `<header class="entry-head"><h1>Not found</h1><p class="lede">There's no entry with that id. <a href="archive.html"><u>Back to the archive</u></a>.</p></header>`;
      return;
    }
    document.title = `${e.title} — ${SITE.name}`;
    const newer = entries[i - 1];
    const older = entries[i + 1];
    const figure = (src, caption, firstVisible = false) =>
      `<figure><img src="${esc(src)}" alt="${esc(caption || "")}" ${firstVisible ? 'fetchpriority="high"' : 'loading="lazy"'}>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;

    // A "post" entry (reader: true) reads like the original publication:
    // white page, Georgia serif, a subtitle and byline row instead of the
    // usual dark kicker/lede header. Everything else (tags, pager) is shared.
    if (e.reader) document.body.classList.add("light", "post");

    // Projects put their "Visit" link up top, level with the title, instead
    // of below the cover image with everything else.
    const topVisit = !e.reader && e.type === "project" && e.url;
    const visitLink = (cls) =>
      `<a class="dim${cls ? " " + cls : ""}" href="${esc(e.url)}" target="_blank" rel="noopener">${e.reader ? "Read on Substack" : "Visit"} ↗</a>`;

    const header = e.reader
      ? `<header class="entry-head post-head">
          <h1>${esc(e.title)}</h1>
          ${e.subtitle ? `<p class="post-subtitle">${esc(e.subtitle)}</p>` : ""}
          <p class="post-byline">${esc(e.byline || SITE.name)} <span aria-hidden="true">·</span> <time datetime="${e.date}">${fmt(e.date)}</time></p>
        </header>`
      : `<header class="entry-head">
          <p class="kicker"><a href="archive.html?cat=${e.category}">${TYPES[e.type]}</a> &nbsp; <time datetime="${e.date}">${fmt(e.date)}</time></p>
          <div class="title-row">
            <h1>${esc(e.title)}</h1>
            ${topVisit ? visitLink("visit-top") : ""}
          </div>
          ${e.summary ? `<p class="lede">${esc(e.summary)}</p>` : ""}
        </header>`;

    // For projects, the cover photo is also a shortcut to the live site.
    const cover = e.image
      ? topVisit
        ? `<figure><a class="cover-link" href="${esc(e.url)}" target="_blank" rel="noopener" aria-label="Visit ${esc(e.title)} ↗"><img src="${esc(e.image)}" alt="${esc(e.caption || "")}" fetchpriority="high"></a>${e.caption ? `<figcaption>${esc(e.caption)}</figcaption>` : ""}</figure>`
        : figure(e.image, e.caption, true)
      : "";

    // A "folder" entry (has `children`) shows those entries as tiles here,
    // the same way the Archive grid does, instead of its own gallery.
    const kids = e.children?.map((id) => entries.find((c) => c.id === id)).filter(Boolean);

    el.innerHTML = `
      ${header}
      ${e.image ? `<div class="entry-cover">${cover}</div>` : ""}
      ${e.body ? `<div class="prose${e.reader ? " post-prose" : ""}">${e.body}</div>` : ""}
      ${kids?.length ? `<ul class="grid children">${kids.map(tile).join("")}</ul>` : ""}
      ${e.gallery?.length ? `<div class="gallery">${e.gallery.map((g) => figure(g.src, g.caption)).join("")}</div>` : ""}
      ${e.url && !topVisit ? `<p class="visit">${visitLink()}</p>` : ""}
      <nav class="pager" aria-label="More entries">
        ${newer ? `<a href="${esc(href(newer))}"${linkAttrs(newer)}><span class="label">Newer</span>${esc(newer.title)}</a>` : ""}
        ${older ? `<a class="older" href="${esc(href(older))}"${linkAttrs(older)}><span class="label">Older</span>${esc(older.title)}</a>` : ""}
      </nav>`;
  }

  ({ home, archive, entry })[document.body.dataset.page]?.();
})();
