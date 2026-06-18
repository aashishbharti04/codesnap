# Changelog

All notable changes to this project are documented here. Format based on
[Keep a Changelog](https://keepachangelog.com/); versioning follows [SemVer](https://semver.org/).

## [1.0.0] — 2026-06-18

### Added
- **Initial release** of CodeSnap — turn code into beautiful, shareable images, 100% client-side.
- From-scratch **syntax highlighter** for 13 languages (JS/TS, Python, JSON, HTML, CSS, Bash,
  Go, Rust, Java, C/C++, SQL, plain).
- **6 syntax themes** (Midnight, Dusk, Frost, Carbon, Sunset, Paper) and **9 gradient
  backgrounds**, plus solid-color and transparent backgrounds.
- macOS-style **window frame** with optional traffic-light dots, editable title, and line numbers.
- Controls for **padding, font size, corner radius, and drop shadow**.
- **Live editor** with real-time highlighting (transparent-textarea overlay) and tab-to-indent.
- **Dependency-free PNG export** (SVG `<foreignObject>` → `<canvas>`) at 1×/2×/3×, plus
  **copy image** to clipboard.
- App **dark/light** mode; all settings persist in `localStorage`.
- Zero dependencies, zero build step.
- Open-source project files: README, MIT LICENSE, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY,
  issue/PR templates, ARCHITECTURE & DEPLOYMENT docs, and CI + GitHub Pages workflows.
