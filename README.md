# katzuo.github.io — Personal Portfolio

Static, dependency-free portfolio site for **Siarhei Svirski** — Lead Software Engineer & Solution Architect.
Designed to be published directly as a GitHub Pages user site at `https://katzuo.github.io`.

## Structure

```
katzuo.github.io/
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

## Publishing to GitHub Pages (when ready)

1. Create the repository `Katzuo/Katzuo.github.io` on GitHub (public).
2. Add the remote and push:

   ```bash
   git remote add origin git@github.com:Katzuo/Katzuo.github.io.git
   git push -u origin main
   ```

3. In **Settings → Pages**, choose *Deploy from a branch* → `main` → `/ (root)` and save.
4. The site goes live at `https://katzuo.github.io` in a minute or two.

> Note: this repository is currently committed locally only and has **not** been pushed.

## Editing content

- All text lives in `index.html` — update the summary, skills, projects and contact details there.
- Colors, spacing and layout are controlled by CSS custom properties at the top of `styles.css`.
- To replace the resume, overwrite `assets/Siarhei-Svirski-Resume.pdf` (keep the filename or update the links in `index.html`).
- To replace the portrait, overwrite `assets/avatar.png` (square image works best).
