# Watchkeeper Technologies — company site

Static site for Watchkeeper Technologies Inc. — the parent company page that presents the suite of WatchKeeper apps and the team.

No build step. Open `index.html` in a browser, or serve the folder:

```bash
cd "/Users/watchkeeper/Git Hub repo/watchkeeper-site"
python3 -m http.server 8080
```

## Layout

```
index.html      page structure + copy
css/style.css   brand tokens (tracks watchkeeper/brand/brand-kit.md v3.0) + layout
js/main.js      APPS[] and TEAM[] arrays → rendered into the page; theme toggle; UTC clock
```

## Editing

- **Add or rename an app:** edit the `APPS` array in `js/main.js`. Fields: `name`, `status` (`live` | `building` | `concept`), `tagline`, `body`, `tags`, optional `link`, optional `featured` (wide card), `icon` (key in `ICONS`).
- **Add a person:** edit `TEAM` in `js/main.js`. Use `open: true` for a vacancy card.
- **Brand colours:** the `:root` and `:root[data-theme="light"]` blocks in `css/style.css` mirror the brand kit. Change them there, not inline.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify, Cloudflare Pages). Point it at this folder; `index.html` is the entry.

## Still to confirm

- Android card: update when GotCrew clears Google review and the WatchKeeper logbook ships on Play.
- Team vacancy cards are illustrative.
- App copy mirrors watchkeeper.me/apps (Dec 2026); keep the two in step.
