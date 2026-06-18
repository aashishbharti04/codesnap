<div align="center">

# ✂️ CodeSnap

### Turn your code into beautiful, shareable images

Paste code, pick a theme and background, and export a crisp PNG for your README, blog, slides,
or socials. **100% in your browser** — your code is never uploaded anywhere.

<p>
  <img alt="Stack" src="https://img.shields.io/badge/Stack-Vanilla%20JS-f472b6?style=for-the-badge&labelColor=0B0E14">
  <img alt="In-browser" src="https://img.shields.io/badge/100%25-In--browser-818CF8?style=for-the-badge&labelColor=0B0E14">
  <img alt="No deps" src="https://img.shields.io/badge/Dependencies-ZERO-34D399?style=for-the-badge&labelColor=0B0E14">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-fbbf24?style=for-the-badge&labelColor=0B0E14">
</p>

<a href="https://aashishbharti04.github.io/codesnap/"><b>🚀 Live demo</b></a> ·
<a href="docs/ARCHITECTURE.md">🏛️ Architecture</a> ·
<a href="CONTRIBUTING.md">🤝 Contributing</a>

</div>

---

## 📖 Project overview

Great code screenshots make docs, tutorials, and posts far more engaging — but most online
generators send your snippet to a server, and the popular ones bundle heavy libraries.
**CodeSnap** does it all locally with **zero dependencies**: a from-scratch syntax highlighter,
a live editor, and a **dependency-free PNG exporter** (it rasterizes the styled DOM via an SVG
`<foreignObject>` onto a `<canvas>` — no `html2canvas`, no backend).

## 📸 Screenshot

<div align="center">
  <img src="docs/screenshot.svg" alt="CodeSnap UI: controls panel on the left, a gradient stage with a syntax-highlighted code window on the right" width="860">
  <p><sub>Pick language, theme, and background — then export. (Live preview shown.)</sub></p>
</div>

## ✨ Features

- 🎨 **6 syntax themes** (Midnight, Dusk, Frost, Carbon, Sunset, Paper) + **9 gradient backgrounds**, solid color, or transparent
- 🌈 **13 languages** with a built-from-scratch highlighter (JS/TS, Python, JSON, HTML, CSS, Bash, Go, Rust, Java, C/C++, SQL)
- 🪟 **macOS-style window** with optional traffic-light dots, editable title, and line numbers
- 🎚️ Fine controls: **padding**, **font size**, **corner radius**, **drop shadow**
- 🖼️ **Export to PNG** at 1×/2×/3× or **copy the image** straight to your clipboard
- ✍️ **Live editor** with real-time highlighting and tab-to-indent
- 🌗 App **dark/light** mode; your settings persist locally
- 🔒 **100% client-side** — no servers, no uploads, no tracking; works offline
- 🧩 **Zero dependencies, zero build step**

## 🚀 Installation

Static site — no build, no install.

```bash
git clone https://github.com/aashishbharti04/codesnap
cd codesnap
python -m http.server 8000        # or: npx serve .
# open http://localhost:8000
```

Or just open the [live demo](https://aashishbharti04.github.io/codesnap/).

## 🕹️ Usage

1. Paste or type your code in the window (it highlights as you type).
2. Choose a **language**, **theme**, and **background**; tweak padding/font/radius to taste.
3. Set a window **title** and toggle **dots** / **line numbers** / **shadow**.
4. Click **⬇ Download PNG** (pick 1×/2×/3×) or **⧉ Copy image** to paste anywhere.

> 🔒 **Privacy:** highlighting and image rendering happen entirely on your device. The only
> network request is loading the UI web font.

## ⚙️ Configuration

No configuration and no secrets. Your last-used settings (code, theme, background, sliders) are
saved to `localStorage` so the app reopens where you left off.

## ☁️ Deployment

Auto-deploys to **GitHub Pages** via [`.github/workflows/pages.yml`](.github/workflows/pages.yml)
(Settings → Pages → Source: **GitHub Actions**). Being fully static, it also runs on Netlify,
Vercel, Cloudflare Pages, or any web server. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## 🗂️ Folder structure

```
codesnap/
├── index.html              # app shell (controls panel + stage + card)
├── assets/
│   ├── css/style.css       # design system + the editor-overlay layout
│   └── js/
│       ├── highlight.js    # from-scratch syntax highlighter (+ language config)
│       ├── themes.js       # syntax themes & background presets
│       ├── export.js       # dependency-free DOM → PNG (SVG foreignObject → canvas)
│       └── app.js          # state, controls, live editor, export wiring
├── docs/                   # architecture, deployment, screenshot
└── .github/                # workflows + issue/PR templates
```

## ❓ FAQ

**Is my code uploaded?** No. Everything runs in your browser; there's no backend or analytics.

**How does PNG export work without a library?** The styled code window is cloned, its computed
styles are inlined, and it's wrapped in an SVG `<foreignObject>` that's rasterized onto a
`<canvas>`. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

**Why does the exported font look like a system mono font?** CodeSnap uses your OS's monospace
stack so the export is pixel-faithful without embedding a web font.

**Copy image isn't working?** The async Clipboard image API needs a supporting browser and a
secure context (https). Download always works as a fallback.

## 🤝 Contributing

PRs welcome — new themes, backgrounds, and languages are easy wins! See
[CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
Security reports: [SECURITY.md](SECURITY.md).

## 📄 License

[MIT](LICENSE) © Aashish Bharti — free for educational, learning, and community use.

---

<div align="center">

### 📬 Contact & Connect

**Email:** [aashish@marketdoctorsonline.com](mailto:aashish@marketdoctorsonline.com)

[LinkedIn](https://in.linkedin.com/in/aashana1012) ·
[GitHub](https://github.com/aashishbharti04) ·
[YouTube](https://www.youtube.com/@CodeWithAsur) ·
[Instagram](https://www.instagram.com/asurwave1012)

<sub>© CodeSnap. All rights reserved. · This project is open source and available for
educational, learning, and community contributions.</sub>

</div>
