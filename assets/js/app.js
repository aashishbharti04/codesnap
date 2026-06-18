import { highlight, LANGUAGES } from "./highlight.js";
import { THEMES, BACKGROUNDS } from "./themes.js";
import { downloadPNG, copyPNG } from "./export.js";

const $ = (s) => document.querySelector(s);

const DEFAULT_CODE = `// CodeSnap — beautiful code images, in your browser
export function greet(name = "world") {
  const msg = \`Hello, \${name}!\`;
  console.log(msg);
  return msg;
}

greet("CodeSnap");`;

const defaults = {
  code: DEFAULT_CODE, lang: "javascript", theme: "midnight",
  bg: "aurora", bgMode: "gradient", bgColor: "#667eea",
  padding: 64, fontSize: 14, radius: 14, shadow: true,
  title: "app.js", dots: true, lineNumbers: false,
};

let state = load();
function load() {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem("codesnap") || "{}") }; }
  catch { return { ...defaults }; }
}
const save = () => localStorage.setItem("codesnap", JSON.stringify(state));

// ---------- elements ----------
const card = $("#card"), stage = $("#stage"), ta = $("#code"), hl = $("#hlcode"),
  gutter = $("#gutter"), preEl = $(".hl");

// ---------- build controls ----------
function buildLangs() {
  $("#lang").innerHTML = LANGUAGES.map(([v, t]) => `<option value="${v}">${t}</option>`).join("");
  $("#lang").value = state.lang;
}
function buildThemes() {
  $("#themes").innerHTML = THEMES.map((t) =>
    `<button class="swatch" data-theme="${t.id}" title="${t.name}" style="background:${t.bg};color:${t.keyword}">Aa</button>`).join("");
}
function buildBackgrounds() {
  $("#backgrounds").innerHTML = BACKGROUNDS.map((b) =>
    `<button class="swatch" data-bg="${b.id}" title="${b.name}" style="background:${b.css}"></button>`).join("");
}
function markActive() {
  document.querySelectorAll("[data-theme]").forEach((el) => el.classList.toggle("on", el.dataset.theme === state.theme));
  document.querySelectorAll("[data-bg]").forEach((el) => el.classList.toggle("on", state.bgMode === "gradient" && el.dataset.bg === state.bg));
  document.querySelectorAll("[data-bgmode]").forEach((el) => el.classList.toggle("on", el.dataset.bgmode === state.bgMode));
}

// ---------- apply state ----------
function applyTheme() {
  const t = THEMES.find((x) => x.id === state.theme) || THEMES[0];
  const v = card.style;
  v.setProperty("--c-bg", t.bg); v.setProperty("--c-text", t.text);
  v.setProperty("--c-comment", t.comment); v.setProperty("--c-string", t.string);
  v.setProperty("--c-keyword", t.keyword); v.setProperty("--c-number", t.number);
  v.setProperty("--c-function", t.function); v.setProperty("--c-literal", t.literal);
  v.setProperty("--c-punct", t.punct);
  card.classList.toggle("light-card", !!t.light);
}
function applyBackground() {
  if (state.bgMode === "transparent") { stage.style.background = ""; stage.classList.add("transparent"); }
  else {
    stage.classList.remove("transparent");
    stage.style.background = state.bgMode === "solid" ? state.bgColor
      : (BACKGROUNDS.find((b) => b.id === state.bg) || BACKGROUNDS[0]).css;
  }
}
function applyLayout() {
  stage.style.padding = state.padding + "px";
  card.style.setProperty("--fs", state.fontSize + "px");
  card.style.borderRadius = state.radius + "px";
  card.classList.toggle("no-shadow", !state.shadow);
  $("#dotsEl").style.display = state.dots ? "" : "none";
  $("#cardTitle").textContent = state.title;
  $("#cardTitle").style.display = state.title ? "" : "none";
  gutter.style.display = state.lineNumbers ? "block" : "none";
}
function renderCode() {
  ta.value = state.code;
  hl.innerHTML = highlight(state.code, state.lang) + "\n";
  if (state.lineNumbers) {
    const n = state.code.split("\n").length;
    gutter.innerHTML = Array.from({ length: n }, (_, i) => i + 1).join("<br>");
  }
}
function syncSliders() {
  $("#padding").value = state.padding; $("#v-pad").textContent = state.padding + "px";
  $("#fontSize").value = state.fontSize; $("#v-font").textContent = state.fontSize + "px";
  $("#radius").value = state.radius; $("#v-rad").textContent = state.radius + "px";
  $("#shadow").checked = state.shadow; $("#dots").checked = state.dots; $("#lineNumbers").checked = state.lineNumbers;
  $("#title").value = state.title; $("#bgColor").value = state.bgColor;
}
function renderAll() { applyTheme(); applyBackground(); applyLayout(); renderCode(); markActive(); }

// ---------- events ----------
$("#lang").addEventListener("change", (e) => { state.lang = e.target.value; renderCode(); save(); });
$("#themes").addEventListener("click", (e) => { const b = e.target.closest("[data-theme]"); if (b) { state.theme = b.dataset.theme; applyTheme(); markActive(); save(); } });
$("#backgrounds").addEventListener("click", (e) => { const b = e.target.closest("[data-bg]"); if (b) { state.bg = b.dataset.bg; state.bgMode = "gradient"; applyBackground(); markActive(); save(); } });
document.querySelectorAll("[data-bgmode]").forEach((btn) => btn.addEventListener("click", () => {
  state.bgMode = btn.dataset.bgmode; applyBackground(); markActive(); save();
}));
$("#bgColor").addEventListener("input", (e) => { state.bgColor = e.target.value; state.bgMode = "solid"; applyBackground(); markActive(); save(); });
$("#padding").addEventListener("input", (e) => { state.padding = +e.target.value; applyLayout(); syncSliders(); save(); });
$("#fontSize").addEventListener("input", (e) => { state.fontSize = +e.target.value; applyLayout(); syncSliders(); save(); });
$("#radius").addEventListener("input", (e) => { state.radius = +e.target.value; applyLayout(); syncSliders(); save(); });
$("#shadow").addEventListener("change", (e) => { state.shadow = e.target.checked; applyLayout(); save(); });
$("#dots").addEventListener("change", (e) => { state.dots = e.target.checked; applyLayout(); save(); });
$("#lineNumbers").addEventListener("change", (e) => { state.lineNumbers = e.target.checked; applyLayout(); renderCode(); save(); });
$("#title").addEventListener("input", (e) => { state.title = e.target.value; applyLayout(); save(); });

ta.addEventListener("input", () => { state.code = ta.value; renderCode(); save(); });
ta.addEventListener("scroll", () => { preEl.scrollTop = ta.scrollTop; preEl.scrollLeft = ta.scrollLeft; gutter.scrollTop = ta.scrollTop; });
// keep Tab inside the editor as indentation
ta.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    const s = ta.selectionStart, en = ta.selectionEnd;
    ta.value = ta.value.slice(0, s) + "  " + ta.value.slice(en);
    ta.selectionStart = ta.selectionEnd = s + 2;
    state.code = ta.value; renderCode(); save();
  }
});

// ---------- export ----------
async function withMsg(fn, busy, done) {
  const msg = $("#export-msg");
  msg.textContent = busy; msg.className = "msg";
  try { await fn(); msg.textContent = done; msg.className = "msg ok"; }
  catch (e) { msg.textContent = "✗ " + e.message; msg.className = "msg err"; }
  setTimeout(() => { msg.textContent = ""; }, 2500);
}
$("#btn-download").addEventListener("click", () => withMsg(
  () => downloadPNG(card, (state.title || "codesnap").replace(/[^\w.-]+/g, "_") + ".png", +$("#scale").value),
  "Rendering…", "✓ Downloaded"));
$("#btn-copy").addEventListener("click", () => withMsg(
  () => copyPNG(card, +$("#scale").value), "Rendering…", "✓ Copied to clipboard"));

// ---------- app theme ----------
function initTheme() {
  const saved = localStorage.getItem("codesnap-ui") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  setTheme(saved);
  $("#btn-theme").addEventListener("click", () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
}
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  $("#btn-theme").textContent = t === "dark" ? "🌙" : "☀️";
  localStorage.setItem("codesnap-ui", t);
}

// ---------- footer ----------
function renderFooter() {
  const socials = {
    LinkedIn: "https://in.linkedin.com/in/aashana1012", GitHub: "https://github.com/aashishbharti04",
    YouTube: "https://www.youtube.com/@CodeWithAsur", Instagram: "https://www.instagram.com/asurwave1012",
  };
  const links = Object.entries(socials).map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener">${k}</a>`).join("");
  $("#footer").innerHTML = `
    <div class="footer-inner">
      <span>✂️ <b>CodeSnap</b> · beautiful code images, 100% in your browser — nothing uploaded</span>
      <span class="footer-links">${links} · <a href="mailto:aashish@marketdoctorsonline.com">Contact</a></span>
    </div>
    <div class="footer-bottom">© ${new Date().getFullYear()} CodeSnap. All rights reserved. · Open source — free for educational, learning &amp; community contributions.</div>`;
}

// ---------- boot ----------
buildLangs(); buildThemes(); buildBackgrounds();
syncSliders(); renderAll(); initTheme(); renderFooter();
