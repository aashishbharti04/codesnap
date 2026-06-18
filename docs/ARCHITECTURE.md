# Architecture

CodeSnap is a **zero-dependency, fully client-side** app with three interesting pieces: a
syntax highlighter, a live editor, and a dependency-free image exporter.

```
        ┌──────────────────────────── app.js ────────────────────────────┐
        │  state (localStorage)  →  controls  →  renderAll()              │
        │   • applyTheme()  sets CSS vars on the card                     │
        │   • applyBackground()  sets the stage gradient/solid/transparent│
        │   • renderCode()  → highlight(code, lang) into the .hl layer    │
        └───────┬───────────────────────┬───────────────────────┬────────┘
                │                        │                        │
          highlight.js              themes.js                export.js
        tokenizer + langs       THEMES + BACKGROUNDS      DOM → PNG (no deps)
```

## 1. Syntax highlighter (`highlight.js`)

A compact tokenizer builds one combined regex with named groups
(`comment | string | number | ident`) per language. Idents are classified against a keyword
set (and literal set), with a lookahead for `(` to detect function calls. Markup languages
(HTML/XML) use a small dedicated pass. Output is HTML with `<span class="tok-*">` wrappers; the
colors come from CSS variables set by the active theme, so re-theming is instant and free.

## 2. Live editor (transparent-textarea overlay)

The classic, dependency-free code-editor trick:

- A `<pre class="hl">` shows the **highlighted** code.
- A `<textarea>` sits exactly on top with **transparent text** and a visible caret.
- Both share identical font, size, line-height, padding, and wrapping, so the caret lines up
  with the highlighted glyphs. On input the textarea's value is re-highlighted into the `<pre>`.

## 3. Dependency-free PNG export (`export.js`)

No `html2canvas`, no server. The pipeline:

1. **Clone** the code-window node.
2. **Inline computed styles** by walking the original and clone in parallel and copying a
   curated set of CSS properties — so the clone is self-contained with no external stylesheet.
3. Remove the (transparent) editing textarea from the clone.
4. Wrap the clone's serialized HTML in an SVG `<foreignObject>` sized to the node.
5. Load that SVG into an `<img>`, **draw it onto a `<canvas>`** at the chosen scale.
6. `canvas.toBlob()` → download or `ClipboardItem` copy.

Using the OS monospace stack keeps the rasterized text pixel-faithful without embedding a font.

## Why these decisions

- **CSS-variable theming** means the highlighter is theme-agnostic — one render, many looks.
- **foreignObject rasterization** is the only fully client-side, dependency-free way to turn
  styled HTML into an image, and it keeps the bundle at literally zero KB of third-party code.
- **localStorage persistence** makes the tool feel like an app you return to.
