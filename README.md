# Jose Romero — Portfolio

Chicago-born, Milwaukee-built. A plain HTML/CSS/JS site, with no build step.

## Files

- `index.html` — all the content
- `styles.css` — look and feel (edit the colors under `:root`)
- `script.js` — scroll reveal and count-up numbers (optional polish)
- `assets/` — `profile.jpg`, `Jose_Romero_Resume.pdf`, `resume-preview.png`
- `render.yaml` — optional Render static-site config

## Updating

- **Résumé:** replace `assets/Jose_Romero_Resume.pdf` (keep the name), and refresh `assets/resume-preview.png` (a screenshot of page 1).
- **Project screenshots:** save `assets/datalager.png` and `assets/pas.png` (about 1280×800). Until they exist, the site shows a branded placeholder.

## Preview locally

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Deploy

- **GitHub Pages:** name the repo `jdrome.github.io`, then Settings > Pages > Deploy from branch `main` / root.
- **Render:** New > Static Site (or Blueprint using `render.yaml`), publish directory `.`.
