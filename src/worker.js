import { matchInstitution } from "./institutions.js";

const BOT = /bot|crawl|spider|slurp|preview|monitor|curl|wget|python-requests|headless|facebookexternalhit|slack|whatsapp|telegram/i;

export default {
  async fetch(request, env, ctx) {
    const response = await env.ASSETS.fetch(request);
    if (isPageView(request, response)) {
      ctx.waitUntil(
        logVisit(request, env).catch((err) => console.error("visit log failed", err)),
      );
    }
    return response;
  },
};

function isPageView(request, response) {
  return (
    request.method === "GET" &&
    response.status === 200 &&
    (response.headers.get("content-type") ?? "").includes("text/html")
  );
}

async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function logVisit(request, env) {
  const url = new URL(request.url);
  const cf = request.cf ?? {};
  const ip = request.headers.get("CF-Connecting-IP") ?? "";
  const ua = request.headers.get("User-Agent") ?? "";
  const { institution, isEducation } = matchInstitution(cf.asOrganization);
  const source = url.searchParams.get("s") ?? url.searchParams.get("src") ?? url.searchParams.get("utm_source");

  await env.DB.prepare(
    `INSERT INTO visits
       (path, query, source, city, region, country, timezone, asn, as_org,
        institution, is_education, is_bot, ip_hash, referer, user_agent, language)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      url.pathname,
      url.search.slice(0, 200) || null,
      source?.slice(0, 64) ?? null,
      cf.city ?? null,
      cf.region ?? null,
      cf.country ?? null,
      cf.timezone ?? null,
      cf.asn ?? null,
      cf.asOrganization ?? null,
      institution,
      isEducation ? 1 : 0,
      BOT.test(ua) ? 1 : 0,
      ip ? await sha256((env.IP_SALT ?? "") + ip) : null,
      request.headers.get("Referer")?.slice(0, 300) ?? null,
      ua.slice(0, 300),
      request.headers.get("Accept-Language")?.split(",")[0] ?? null,
    )
    .run();
}
