# Contributing to CodeSnap

Thanks for helping make beautiful code images! ✂️ New themes, backgrounds, and languages are
especially welcome and easy to add.

## Development setup

No build step, no dependencies:

```bash
git clone https://github.com/aashishbharti04/codesnap
cd codesnap
python -m http.server 8000     # or: npx serve .
# open http://localhost:8000
```

Edit files and refresh. (ES modules require an `http(s)` origin — don't open `index.html` as a `file://`.)

## Project layout

| File | Responsibility |
|------|----------------|
| `assets/js/highlight.js` | From-scratch tokenizer + per-language keyword config. |
| `assets/js/themes.js` | `THEMES` (card colors) and `BACKGROUNDS` (stage gradients). |
| `assets/js/export.js` | DOM → PNG via SVG `<foreignObject>` → `<canvas>` (no deps). |
| `assets/js/app.js` | State, controls, live editor, export wiring, persistence. |
| `assets/css/style.css` | Design system + the pre/textarea editor-overlay layout. |

## Easy contributions

**Add a theme** — append an object to `THEMES` in `themes.js`:

```js
{ id: "ocean", name: "Ocean", bg: "#0b1f2a", text: "#d6f0ff",
  comment: "#5b7a8c", string: "#7fdca4", keyword: "#5eb0ef",
  number: "#ffb86c", function: "#c792ea", literal: "#ff6b9d", punct: "#d6f0ff" }
```

**Add a background** — append to `BACKGROUNDS`: `{ id, name, css: "linear-gradient(...)" }`.

**Add a language** — add a keyword string to `KW` and an entry to `LANGS` in `highlight.js`,
then list it in `LANGUAGES`.

## Ground rules

- **Stay dependency-free and build-free** — vanilla HTML/CSS/JS only.
- **Keep everything client-side** — no network calls or analytics. Privacy is the point.
- Escape user input before inserting HTML (the highlighter already does).
- When editing the editor layout, keep `.hl` and `.code-input` metrics identical so the caret
  aligns with the highlighted text.

## Pull requests

1. Fork → feature branch.
2. Test in dark **and** light app theme, try the export at 2×, and check a narrow viewport.
3. Open a PR using the template (before/after screenshots welcome — made with CodeSnap, ideally!).

By contributing you agree your work is licensed under the [MIT License](LICENSE).
