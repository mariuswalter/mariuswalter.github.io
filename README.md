# Academic site

A tiny, dependency-free academic homepage. No Jekyll, no build step. **All content lives in `content.js`.**

## Publish (one time)
1. Repo **Settings > Pages**, set Source to *Deploy from a branch*, Branch `main`, folder `/ (root)`. Save.
2. Site goes live at `https://mariuswalter.github.io/academic-site/` within a minute or two.
3. To use `www.mariuswalter.com`: add a file named `CNAME` containing `www.mariuswalter.com`, and at your DNS provider point `www` (CNAME) to `mariuswalter.github.io`. (This replaces your current site, so do it only once you are happy.)

## Update content
- **On github.com:** open `content.js`, click the pencil icon, edit, then *Commit changes*. Live in about a minute.
- **Locally:** `git clone`, edit `content.js`, open `index.html` in a browser to preview, then `git add . && git commit -m "update" && git push`.

| To change | Edit in `content.js` |
|---|---|
| Name, tagline, email | top-level fields |
| Buttons (Scholar, ORCID...) | `links` |
| Research themes | `research` (add/remove entries) |
| Papers | `publications` (newest first) |
| News | `news` |

## Files
- Upload your CV to `files/cv.pdf` (Add file > Upload files).
- Add a profile photo as `assets/profile.jpg`; it is used for link previews.

## Design
Edit colors/fonts in the variables at the top of `style.css`. Dark mode follows the visitor's system and has a toggle.
