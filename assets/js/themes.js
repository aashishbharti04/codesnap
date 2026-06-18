/* Syntax themes (card colors) and stage background presets. */

export const THEMES = [
  {
    id: "midnight", name: "Midnight",
    bg: "#1e1e2e", text: "#cdd6f4", comment: "#6c7086", string: "#a6e3a1",
    keyword: "#cba6f7", number: "#fab387", function: "#89b4fa", literal: "#f38ba8", punct: "#bac2de",
  },
  {
    id: "dusk", name: "Dusk",
    bg: "#282a36", text: "#f8f8f2", comment: "#6272a4", string: "#f1fa8c",
    keyword: "#ff79c6", number: "#bd93f9", function: "#50fa7b", literal: "#ffb86c", punct: "#f8f8f2",
  },
  {
    id: "frost", name: "Frost",
    bg: "#2e3440", text: "#d8dee9", comment: "#7b88a1", string: "#a3be8c",
    keyword: "#81a1c1", number: "#b48ead", function: "#88c0d0", literal: "#ebcb8b", punct: "#d8dee9",
  },
  {
    id: "carbon", name: "Carbon",
    bg: "#0d1117", text: "#e6edf3", comment: "#8b949e", string: "#a5d6ff",
    keyword: "#ff7b72", number: "#79c0ff", function: "#d2a8ff", literal: "#56d364", punct: "#e6edf3",
  },
  {
    id: "sunset", name: "Sunset",
    bg: "#211e2e", text: "#f4e8ff", comment: "#8b7fa8", string: "#ffcb6b",
    keyword: "#ff6b9d", number: "#ff9e64", function: "#7dcfff", literal: "#c3e88d", punct: "#e7dfff",
  },
  {
    id: "paper", name: "Paper (light)", light: true,
    bg: "#fbfbfd", text: "#1c1e26", comment: "#a0a1a7", string: "#50a14f",
    keyword: "#a626a4", number: "#986801", function: "#4078f2", literal: "#e45649", punct: "#383a42",
  },
];

export const BACKGROUNDS = [
  { id: "aurora", name: "Aurora", css: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)" },
  { id: "sky", name: "Sky", css: "linear-gradient(135deg,#2193b0 0%,#6dd5ed 100%)" },
  { id: "candy", name: "Candy", css: "linear-gradient(135deg,#f093fb 0%,#f5576c 100%)" },
  { id: "lime", name: "Lime", css: "linear-gradient(135deg,#0ba360 0%,#3cba92 100%)" },
  { id: "peach", name: "Peach", css: "linear-gradient(135deg,#ff9a9e 0%,#fad0c4 100%)" },
  { id: "ocean", name: "Ocean", css: "linear-gradient(135deg,#4facfe 0%,#00f2fe 100%)" },
  { id: "grape", name: "Grape", css: "linear-gradient(135deg,#5f2c82 0%,#49a09d 100%)" },
  { id: "ember", name: "Ember", css: "linear-gradient(135deg,#f12711 0%,#f5af19 100%)" },
  { id: "slate", name: "Slate", css: "linear-gradient(135deg,#434343 0%,#000000 100%)" },
];
