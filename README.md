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

Hosted on Cloudflare Pages (project `dldmsdn`). Pushing to `main` deploys it.

## Visit logging

`functions/_middleware.js` runs on every request and writes each HTML page view to the D1
database `website-visits` (id `69a16d0b-8e90-4a0b-a319-271e4734737f`, table `visits` from
`migrations/0001_create_visits.sql`). It needs two settings in the Cloudflare dashboard,
under Workers & Pages > dldmsdn > Settings:

- Bindings > Add > D1 database: variable name `DB`, database `website-visits`
- Variables and secrets > Add: `IP_SALT` (secret), any long random string

Add both for Production, then redeploy.

Read the log with the queries in `queries.sql`.

Tag each application's link so you can tell visits apart: `yoursite.com/?src=yale`.
Add school network names to `functions/_institutions.js` as they show up in the
"unmatched education networks" query.
