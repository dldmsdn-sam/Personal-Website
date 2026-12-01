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

Any static host works. Two easy options:
- **Netlify Drop**: drag this folder onto app.netlify.com/drop.
- **GitHub Pages**: push to a repo and enable Pages in its settings.
# Personal-Website
