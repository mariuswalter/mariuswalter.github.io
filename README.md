# Marius Walter - personal website

Lean Jekyll site rebuilt from `mariuswalter.github.io`, with the unused academicpages template code removed.

- Content: `index.md` (about), `publications.md`, `cv.md`; site settings in `_config.yml`.
- Layout and styling: `_layouts/default.html`, `assets/css/main.css`, `assets/js/theme.js`.
- No jQuery, no Sass, no Google Analytics, no external fonts or comment systems.
- Photos and PDFs are still loaded from the old site via `legacy_assets` in `_config.yml`; copy `images/` and `files/` here, then set `legacy_assets: ""`.
- Builds with the built-in GitHub Pages Jekyll build. Remove the old `.nojekyll`, `index.html`, `content.js`, `app.js` and `style.css` from the repo root.
