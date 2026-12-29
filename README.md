# Bo Zeng — Academic Homepage (`BobTsang-NLP.github.io`)

Minimalist, zero-build static academic homepage hosted on GitHub Pages at [https://bobtsang-nlp.github.io](https://bobtsang-nlp.github.io).

## Structure

- `index.html` — Page layout and bio
- `styles.css` — Light & Dark editorial academic styling
- `data/site-data.js` — All structured content (News, 16 Publications with BibTeX, Experience, Education, Open Source, Honors)
- `app.js` — Theme switcher, publication filtering, BibTeX drawer & clipboard copy
- `assets/avatar.jpg` — Profile portrait
- `assets/favicon.svg` — Minimal `BZ` monogram favicon

## Updating Content

To add a new paper or news update, edit `data/site-data.js` directly — no build step or dependencies required.

## Local Preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
