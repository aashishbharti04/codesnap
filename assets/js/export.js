/* Dependency-free DOM → PNG.
 * Clones the target node, inlines computed styles (so no external CSS is needed),
 * wraps it in an SVG <foreignObject>, rasterizes via an <img>, and draws to a canvas. */

const COPY_PROPS = [
  "box-sizing", "display", "position", "top", "left", "width", "height",
  "margin", "margin-top", "margin-right", "margin-bottom", "margin-left",
  "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
  "border", "border-top", "border-right", "border-bottom", "border-left",
  "border-radius", "border-color", "border-width", "border-style",
  "background", "background-color", "background-image", "background-size", "background-position",
  "color", "font", "font-family", "font-size", "font-weight", "font-style",
  "line-height", "letter-spacing", "text-align", "text-decoration",
  "white-space", "word-break", "overflow-wrap", "tab-size",
  "box-shadow", "opacity", "gap", "flex-direction", "align-items", "justify-content",
];

function inlineStyles(src, clone) {
  const cs = getComputedStyle(src);
  let css = "";
  for (const p of COPY_PROPS) {
    const v = cs.getPropertyValue(p);
    if (v) css += `${p}:${v};`;
  }
  clone.setAttribute("style", css);
  const sKids = src.children, cKids = clone.children;
  for (let i = 0; i < sKids.length; i++) inlineStyles(sKids[i], cKids[i]);
}

export async function nodeToCanvas(node, scale = 2) {
  const rect = node.getBoundingClientRect();
  const w = Math.ceil(rect.width), h = Math.ceil(rect.height);
  const clone = node.cloneNode(true);
  // inline styles while the clone still mirrors the source tree 1:1…
  inlineStyles(node, clone);
  // …then drop the editing textarea (its text is transparent anyway)
  clone.querySelectorAll("textarea, .no-export").forEach((el) => el.remove());
  // ensure the highlighted layer is opaque in the export
  clone.querySelectorAll(".hl").forEach((el) => { el.style.position = "static"; });

  const xml = new XMLSerializer().serializeToString(clone);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">` +
    `<foreignObject x="0" y="0" width="${w}" height="${h}">` +
    `<div xmlns="http://www.w3.org/1999/xhtml">${xml}</div>` +
    `</foreignObject></svg>`;

  const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error("render failed")); img.src = url; });

  const canvas = document.createElement("canvas");
  canvas.width = w * scale; canvas.height = h * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.drawImage(img, 0, 0);
  return canvas;
}

export async function downloadPNG(node, filename = "codesnap.png", scale = 2) {
  const canvas = await nodeToCanvas(node, scale);
  await new Promise((res) => canvas.toBlob((blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    res();
  }, "image/png"));
}

export async function copyPNG(node, scale = 2) {
  const canvas = await nodeToCanvas(node, scale);
  const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
  if (!navigator.clipboard || !window.ClipboardItem) throw new Error("Clipboard images unsupported in this browser");
  await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
}
