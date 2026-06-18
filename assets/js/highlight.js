/* Tiny dependency-free syntax highlighter.
 * Returns HTML with <span class="tok-*"> wrappers. Good enough for screenshots,
 * not a full parser. Supported languages are configured in LANGS below. */

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

const KW = {
  js: "const let var function return if else for while do switch case break continue new class extends super this import export from default async await yield try catch finally throw typeof instanceof in of delete void static get set",
  ts: "interface type enum implements namespace as keyof readonly public private protected abstract declare infer satisfies",
  py: "def return if elif else for while break continue import from as class try except finally raise with lambda yield global nonlocal pass assert del in is not and or async await print",
  go: "func package import var const type struct interface map chan go defer return if else for range switch case default break continue select fallthrough",
  rust: "fn let mut const struct enum impl trait pub use mod match if else loop while for in return where async await move ref dyn as crate self super",
  java: "public private protected class interface extends implements static final void new return if else for while switch case break continue try catch finally throw throws import package this super abstract enum instanceof int long double float boolean char",
  c: "int char float double void long short unsigned signed struct union enum typedef const static return if else for while switch case break continue sizeof include define class public private protected namespace using template new delete auto",
  sql: "select from where insert update delete create table drop alter join left right inner outer full on group by order having limit and or not as distinct into values set index primary key foreign references default union count sum avg min max",
  bash: "if then else elif fi for in do done while case esac function return echo export local read cd exit source alias",
};
const set = (s) => new Set(s.split(/\s+/));

const LANGS = {
  javascript: { line: "//", block: true, kw: set(KW.js), lit: set("true false null undefined NaN Infinity") },
  typescript: { line: "//", block: true, kw: set(KW.js + " " + KW.ts), lit: set("true false null undefined NaN") },
  python: { line: "#", block: false, kw: set(KW.py), lit: set("True False None") },
  json: { line: null, block: false, kw: set(""), lit: set("true false null") },
  css: { line: null, block: true, kw: set(""), lit: set("") },
  bash: { line: "#", block: false, kw: set(KW.bash), lit: set("true false") },
  go: { line: "//", block: true, kw: set(KW.go), lit: set("true false nil iota") },
  rust: { line: "//", block: true, kw: set(KW.rust), lit: set("true false None Some Ok Err") },
  java: { line: "//", block: true, kw: set(KW.java), lit: set("true false null") },
  cpp: { line: "//", block: true, kw: set(KW.c), lit: set("true false nullptr NULL") },
  sql: { line: "--", block: true, kw: set(KW.sql), lit: set("true false null"), ci: true },
  plain: { line: null, block: false, kw: set(""), lit: set("") },
};

function markupHighlight(code) {
  const re = /<!--[\s\S]*?-->|<\/?[A-Za-z][\w-]*|\/?>|[A-Za-z_:][\w.:-]*=|"[^"]*"|'[^']*'/g;
  let out = "", last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const t = m[0];
    let cls = "";
    if (t.startsWith("<!--")) cls = "tok-comment";
    else if (t[0] === "<") cls = "tok-keyword";
    else if (t === ">" || t === "/>") cls = "tok-punct";
    else if (t.endsWith("=")) cls = "tok-function";
    else if (t[0] === '"' || t[0] === "'") cls = "tok-string";
    out += cls ? `<span class="${cls}">${esc(t)}</span>` : esc(t);
    last = m.index + t.length;
  }
  out += esc(code.slice(last));
  return out;
}

export function highlight(code, lang) {
  if (lang === "html" || lang === "xml") return markupHighlight(code);
  const L = LANGS[lang] || LANGS.plain;
  const alts = [];
  const c = [];
  if (L.block) c.push("/\\*[\\s\\S]*?\\*/");
  if (L.line === "//") c.push("//[^\\n]*");
  else if (L.line === "#") c.push("#[^\\n]*");
  else if (L.line === "--") c.push("--[^\\n]*");
  if (c.length) alts.push(`(?<comment>${c.join("|")})`);
  alts.push("(?<string>`(?:\\\\.|[^`\\\\])*`|\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')");
  alts.push("(?<number>\\b0x[\\da-fA-F]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b)");
  alts.push("(?<ident>[A-Za-z_$][\\w$]*)");
  const re = new RegExp(alts.join("|"), "g");
  let out = "", last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const t = m[0], g = m.groups;
    if (g.comment !== undefined) out += `<span class="tok-comment">${esc(t)}</span>`;
    else if (g.string !== undefined) out += `<span class="tok-string">${esc(t)}</span>`;
    else if (g.number !== undefined) out += `<span class="tok-number">${esc(t)}</span>`;
    else {
      const key = L.ci ? t.toLowerCase() : t;
      if (L.kw.has(key)) out += `<span class="tok-keyword">${esc(t)}</span>`;
      else if (L.lit.has(key)) out += `<span class="tok-literal">${esc(t)}</span>`;
      else if (/^\s*\(/.test(code.slice(m.index + t.length))) out += `<span class="tok-function">${esc(t)}</span>`;
      else out += esc(t);
    }
    last = m.index + t.length;
    if (t.length === 0) re.lastIndex++;
  }
  out += esc(code.slice(last));
  return out;
}

export const LANGUAGES = [
  ["javascript", "JavaScript"], ["typescript", "TypeScript"], ["python", "Python"],
  ["json", "JSON"], ["html", "HTML"], ["css", "CSS"], ["bash", "Bash"],
  ["go", "Go"], ["rust", "Rust"], ["java", "Java"], ["cpp", "C / C++"],
  ["sql", "SQL"], ["plain", "Plain text"],
];
