/**
 * Nettoie du HTML collé depuis Google Docs, Word ou une page web, pour le champ
 * « Contenu » de l'éditeur d'articles. S'exécute dans le navigateur (DOMParser).
 *
 * Le TEXTE n'est jamais modifié : seules la mise en forme et les balises changent.
 *   - garde : titres, paragraphes, listes, gras, italique, liens, tableaux, citations ;
 *   - le H1 devient H2 (la page article a déjà son H1) ;
 *   - retire : styles, classes, spans, polices, images, commentaires ;
 *   - Google Docs : le gras / l'italique posés en style deviennent <strong> / <em>,
 *     et les liens « google.com/url?q=… » retrouvent leur adresse réelle.
 */

const BLOCK_MAP = { H1: "h2", H2: "h2", H3: "h3", H4: "h4", H5: "h4", H6: "h4", P: "p", BLOCKQUOTE: "blockquote" };
const KEEP = new Set(["UL", "OL", "LI", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD"]);
const DROP = new Set(["STYLE", "SCRIPT", "META", "LINK", "TITLE", "IMG", "SVG", "IFRAME", "OBJECT", "VIDEO", "AUDIO"]);

const escapeText = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttr = (text) => escapeText(text).replace(/"/g, "&quot;");

function realHref(href) {
  try {
    const url = new URL(href, "https://suzaliconseil.com");
    if (/(^|\.)google\.[a-z.]+$/.test(url.hostname) && url.pathname === "/url" && url.searchParams.get("q")) {
      return realHref(url.searchParams.get("q"));
    }
    if (url.hostname === "suzaliconseil.com" || url.hostname === "www.suzaliconseil.com") {
      return url.pathname + url.search + url.hash;
    }
    if (!/^https?:$|^mailto:$|^tel:$/.test(url.protocol)) return null;
    return url.href;
  } catch {
    return null;
  }
}

function inlineWrap(node, inner) {
  const style = (node.getAttribute?.("style") || "").toLowerCase();
  const bold = node.nodeName === "STRONG" || (node.nodeName === "B" && !/font-weight:\s*(normal|400)/.test(style)) || /font-weight:\s*(bold|[6-9]00)/.test(style);
  const italic = node.nodeName === "EM" || node.nodeName === "I" || /font-style:\s*italic/.test(style);
  let out = inner;
  if (!out.trim()) return out;
  if (italic) out = `<em>${out}</em>`;
  if (bold) out = `<strong>${out}</strong>`;
  return out;
}

function walk(node, inHeading = false) {
  if (node.nodeType === 3) return escapeText(node.nodeValue.replace(/ /g, " ").replace(/\s+/g, " "));
  if (node.nodeType !== 1) return "";
  const name = node.nodeName;
  if (DROP.has(name)) return "";

  const children = (heading = inHeading) => Array.from(node.childNodes).map((c) => walk(c, heading)).join("");

  if (name === "BR") return "<br>";
  if (BLOCK_MAP[name]) {
    const tag = BLOCK_MAP[name];
    const isHeading = tag.startsWith("h");
    const inner = children(isHeading).trim();
    if (!inner || inner === "<br>") return "";
    return `<${tag}>${inner}</${tag}>\n`;
  }
  if (KEEP.has(name)) {
    let inner = children().trim();
    // Google Docs met un <p> dans chaque <li> : on le retire.
    if (name === "LI" || name === "TD" || name === "TH") inner = inner.replace(/^<p>([\s\S]*)<\/p>$/, "$1").replace(/<\/?p>/g, " ").trim();
    if (!inner) return "";
    const tag = name.toLowerCase();
    const nl = ["UL", "OL", "TABLE", "THEAD", "TBODY", "TR"].includes(name) ? "\n" : "";
    return `<${tag}>${nl}${inner}${nl}</${tag}>\n`;
  }
  if (name === "A") {
    const inner = children();
    const href = realHref(node.getAttribute("href") || "");
    return href && inner.trim() ? `<a href="${escapeAttr(href)}">${inner}</a>` : inner;
  }
  // Inline (span, b, i, strong, em, font…) et conteneurs (div, section…).
  const inner = children();
  if (name === "DIV" || name === "SECTION" || name === "ARTICLE") return inner;
  return inHeading ? inner : inlineWrap(node, inner);
}

/**
 * @param {string} html HTML du presse-papiers (text/html)
 * @returns {string} HTML propre, un bloc par ligne
 */
export function cleanPastedHtml(html) {
  const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
  let out = walk(doc.body);
  // Texte orphelin hors bloc (collage d'une seule ligne) : on l'enveloppe dans un <p>.
  if (out.trim() && !/^\s*<(h[2-4]|p|ul|ol|table|blockquote)/.test(out)) out = `<p>${out.trim()}</p>`;
  return out
    .replace(/<\/(strong|em)>(\s*)<\1>/g, "$2")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Transforme du texte brut collé (sans HTML) en paragraphes. */
export function plainTextToHtml(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => `<p>${escapeText(block).replace(/\n/g, "<br>")}</p>`)
    .join("\n");
}
