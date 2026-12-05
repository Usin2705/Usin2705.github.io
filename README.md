# Nhan Phan Personal Website

Static academic homepage: profile and contact links, news, selected publications, apps and demos, teaching, and service/talks.

## Files

- `index.html` - home page content, SEO metadata, and structured profile data.
- `publications.html` - full publication list with authors and topic filters (`publications.html?tag=<slug>`).
- `styles.css` - layout and theme (follows the system light/dark setting).
- `script.js` - footer year, the news "See more" toggle, and the publication topic filter.
- `photo.jpg` - profile photo.

## Adding news

News lives in the `<ol class="news">` list in `index.html`, newest first. Copy an existing item to the top:

```html
<li>
  <time datetime="2026-11">Nov 2026</time>
  <p>What happened.</p>
</li>
```

Keep news items as plain text; the only links are to video demos.

The six newest items are shown by default; older ones appear behind a "See more" button.

## Adding a publication

In `publications.html`, copy a paper's `<li>` into the right year. Set `data-pub-tags` to one or more
topic slugs (space-separated), and add a matching link in its `.pub-tags` list. The slugs are the
`data-tag` values in the filter list at the top of the page; the home page research tags link to the same slugs.

## Preview

Open `index.html` in a browser. No build step or package installation is required.

## Deploy

The site is served by GitHub Pages from the root of the `main` branch at `https://Usin2705.github.io`.
