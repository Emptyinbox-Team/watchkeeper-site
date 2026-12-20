# Watchkeeper Technologies — company site

Static site for Watchkeeper Technologies Inc. — the studio's portfolio and new-client page: shipped work, services, how a project runs, and who you'd be working with.

No build step. Open `index.html` in a browser, or serve the folder:

```bash
cd "/Users/watchkeeper/Git Hub repo/watchkeeper-site"
python3 -m http.server 8080
```

## Layout

```
index.html      page structure + copy
css/style.css   design tokens (paper / coral / sea-green, Young Serif + Hanken Grotesk) + layout
js/main.js      STACK[], WORK[], SERVICES[] arrays rendered into the page
```

## Editing

- **Add a project:** add an object to `WORK` in `js/main.js` (`name`, `kind`, `href`, `desc`, `stack`).
- **Add a service:** add to `SERVICES` (`glyph` is a key in `GLYPHS`).
- **Ticker:** edit `STACK`.
- **Numbers in the proof strip and copy about the team:** `index.html`.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify, Cloudflare Pages). Point it at this folder; `index.html` is the entry.

## Still to confirm

- GotCrew Android: update the `kind` line when it clears Google review.
- The "12 months, idea to store" figure and the CAD tooling row are drafts; adjust to taste.
