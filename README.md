# NAS Comparison Reports — Synology vs TerraMaster

Two single-page comparison websites built with plain HTML, CSS and JavaScript —
no frameworks, no build step. Both are researched from manufacturer datasheets
and independent reviews, and both are live on Netlify.

| Site | Live URL | Folder |
|---|---|---|
| 🥊 **Model showdown** — Synology DS225+ vs TerraMaster F2-212 | <https://nas-showdown-ds225-vs-f2212.netlify.app> | `/` (project root) |
| ⚡ **Brand showdown** — Synology vs TerraMaster, the brands compared | <https://synology-vs-terramaster.netlify.app> | `/brand-comparison` |

## 1. Model showdown (root)

A deep-dive report comparing two specific 2-bay NAS units — specs, animated
benchmarks, an SVG radar chart, setup guides, datasheets, and an interactive
"which one fits you" recommender. Dark, bold design with scroll effects.

- `index.html` · `styles.css` · `script.js`

## 2. Brand showdown (`brand-comparison/`)

A brand-level comparison: two philosophies, a 12-area head-to-head with a
tug-of-war scoreboard, specs tier by tier, 10 "when to pick which" scenarios,
DSM vs TOS software deep dive, a matcher quiz, glossary and FAQ. Bold dark-neon
design — glassmorphism, animated gradient borders, marquee, 3D tilt.

- `brand-comparison/index.html` · `styles.css` · `script.js`

## Run locally

From either folder:

```bash
python -m http.server 4321
```

Then open <http://localhost:4321>.

## Deploy

Each site has its own `netlify.toml`. Deploy with the Netlify CLI:

```bash
netlify deploy --prod --no-build --dir <folder> --site <site-id>
```

## Sources

All figures reflect official datasheets and independent reviews (NAS Compares,
Tom's Hardware, TechRadar, Neowin, and others) — full source lists are in each
site's footer. Claims were additionally fact-checked against current 2025–2026
coverage (e.g. Synology's DSM 7.3 drive-policy reversal and the removal of
hardware transcoding on 2025 Plus models).

---

*Researched, written and designed by Adam · 2026*
