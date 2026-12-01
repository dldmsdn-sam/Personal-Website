# Website

A personal portfolio and archive in plain HTML, CSS and JavaScript. No build step.

## Pages

- `index.html`: full-screen photos of your featured work. Hover a title to show its photo.
- `archive.html`: everything, as a thumbnail grid grouped by year, with type and tag filters and search.
- `entry.html?id=...`: a single entry (project, writing, media or link).
- `about.html`: edit this page directly.

## Adding things

All content lives in `js/data.js`. Copy an entry, change it, save, and refresh the page.

- Put photos in `images/` and reference them as `image: "images/your-photo.jpg"`.
- `featured: true` puts an entry on the home page. It needs an `image`, which fills the screen.
- Set your name in `SITE.name` at the top of `data.js`. Also change the `<title>` in `index.html`.

Delete `images/placeholder-*.svg` once you've added your own photos.

## Viewing locally

Open `index.html` in a browser. To test on your phone over wifi, run
`python3 -m http.server` in this folder and open the address it prints.

## Publishing

Hosted on Cloudflare as a Worker with static assets (`wrangler.jsonc`). The Worker in
`src/worker.js` serves the pages and logs each HTML view to D1. The logger needs Node.js.

## Visit logging (one-time setup)

```
npm install -g wrangler && wrangler login
wrangler d1 create website-visits          # copy the database_id into wrangler.jsonc
wrangler d1 migrations apply website-visits --remote
wrangler secret put IP_SALT                # any long random string
wrangler deploy
```

Read the log with the queries in `queries.sql`:
`wrangler d1 execute website-visits --remote --file=queries.sql`

Tag each application's link so you can tell visits apart: `yoursite.com/?s=yale`.
Add school network names to `src/institutions.js` as they show up in the "unmatched education networks" query.
# Personal-Website
