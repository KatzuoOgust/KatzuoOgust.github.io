# KatzuoOgust.github.io — Personal Portfolio

Static, dependency-free portfolio site for **Siarhei Svirski** — Lead Software Engineer.
Published as a GitHub Pages user site at `https://katzuoogust.github.io`.

## Structure

```
KatzuoOgust.github.io/
├── index.html                          # Single-page portfolio (hero, about, skills, projects, background, contact)
├── styles.css                          # Theme-aware responsive styles (light/dark, system-font stack)
├── script.js                           # Theme toggle, mobile nav, scroll reveal, active nav highlighting
├── .nojekyll                           # Disables Jekyll processing on GitHub Pages
└── assets/
    ├── avatar.png                      # Portrait used in the hero
    ├── favicon.svg                     # Site icon
    └── Siarhei-Svirski-Resume.pdf      # Downloadable resume
```

## Local preview

No build step required. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publishing to GitHub Pages

Repository: `KatzuoOgust/KatzuoOgust.github.io` (public, branch `main`, Pages source `/`).

The site is live at `https://katzuoogust.github.io`.

> Changes pushed to `main` deploy automatically through GitHub Pages.

## Editing content

- All text lives in `index.html` — update the summary, skills, projects and contact details there.
- Colors, spacing and layout are controlled by CSS custom properties at the top of `styles.css`.
- To replace the resume, overwrite `assets/Siarhei-Svirski-Resume.pdf` (keep the filename or update the links in `index.html`).
- To replace the portrait, overwrite `assets/avatar.png` (square image works best).
