# Werewolf — Trust No One. Survive The Night.

A bilingual (English / العربية) landing page for the social deduction game **Werewolf**, built with plain HTML, CSS and JavaScript — no frameworks, no build step.

**Live demo:** https://apapatika-amine.github.io/werewolf-web/

## Features

- All **19 roles** across Villagers, Specialists, Werewolves and Covenants, each with a generated card artwork, ability, win condition and difficulty.
- Flip-able role cards with a details modal (focus trap, `Esc` to close, focus restore).
- Live search (handles Arabic diacritics), faction filter buttons and a filter dropdown.
- Random role picker.
- Full **English / Arabic** localization with RTL layout and Arabic typography.
- **Dark / light** theme, remembered between visits.
- Animated hero (moon, particles, mist, parallax), scroll-reveal sections, scroll progress bar, scrollspy and back-to-top.
- Synthesized sound effects with a persistent mute toggle.
- Responsive from 320px phones up to large desktops, with `prefers-reduced-motion` support.

## Project structure

```
index.html   Markup, meta tags, early theme/language bootstrap
style.css    Design tokens, themes, RTL rules, responsive layout
script.js    Role data, translations, rendering and all interactions
```

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8765
```

Then visit http://127.0.0.1:8765/.

## Deployment

Hosted with GitHub Pages from the `main` branch (root folder). Any push to `main` republishes the site automatically.
