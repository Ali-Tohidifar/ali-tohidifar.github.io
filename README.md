# ali-tohidifar.github.io

Personal site of Ali TohidiFar: https://ali-tohidifar.github.io

Plain HTML, CSS and a little JavaScript. No build step, no dependencies.

```
index.html            the whole page
assets/css/style.css  theme (light and dark), layout
assets/js/main.js     theme toggle, mobile menu, publication filters
assets/img/           portrait and research figures
data/profile.md       organized source data behind the page, with open questions
```

## Editing

- Content lives in `index.html`; each section is marked with a comment banner.
- Colors and fonts are CSS variables at the top of `assets/css/style.css`. Change `--accent` to re-theme.
- To add a publication, copy an `<li class="pub">` block and set `data-type="journal"` or `"conference"`; add `data-first` for first-author papers.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Pushing to `main` publishes the site through GitHub Pages.
