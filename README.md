# Nhan Phan Personal Website

Static academic homepage: profile and contact links, news, selected publications, apps and demos, teaching, and service/talks.

## Files

- `index.html` - all page content, SEO metadata, and structured profile data.
- `styles.css` - layout and theme (follows the system light/dark setting).
- `script.js` - footer year and the news "See more" toggle.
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

## Preview

Open `index.html` in a browser. No build step or package installation is required.

## Deploy

The site is served by GitHub Pages from the root of the `main` branch at `https://Usin2705.github.io`.
