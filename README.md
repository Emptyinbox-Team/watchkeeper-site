# Watchkeeper Technologies — studio site

Scroll-driven single page for Watchkeeper Technologies Inc.: the studio's portfolio and new-client page.

No build step. `index.html` is the whole site (inline CSS/JS); `img/` holds the product screens.

- Chapters, fan order and copy live in the `APPS` and `FAN` arrays at the top of the `<script>` in `index.html`.
- Chapter `type` is `phone`, `web` (browser frame) or `pair` (two phones).
- Deploy on any static host (GitHub Pages, Vercel, Netlify, Cloudflare Pages).
