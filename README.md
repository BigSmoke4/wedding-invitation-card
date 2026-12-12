# Wedding Invitation · Fabiha & Pallab

Static site (HTML + CSS + JS, no build step) — ready for GitHub Pages.

## Files
- `index.html`, `style.css`, `script.js` — the website
- `invitation-card.jpg` — the invitation card image (shown and downloadable at the end of the page)

## Host on GitHub Pages
1. Create a new repository on GitHub (e.g. `wedding-invitation`).
2. Upload ALL files (including `invitation-card.jpg`) to the repo root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a minute your site is live at `https://<username>.github.io/<repo-name>/`.

## Notes
- Fonts: Google **Chewy** (headings bold, other text normal) + **Amiri** for the Arabic Bismillah.
- Countdown targets Friday 1 Jan 2027, 1:00 PM (Bangladesh time, UTC+6) and runs from each visitor's device clock.
- Event details live in `index.html`; the countdown time is `TARGET` at the top of `script.js`.
