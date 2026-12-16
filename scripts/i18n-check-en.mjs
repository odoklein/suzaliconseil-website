#!/usr/bin/env node
/**
 * Checks the English pages (/en/…) of a running server.
 *
 *   node scripts/i18n-check-en.mjs                 # every EN page + unknown EN URLs
 *   node scripts/i18n-check-en.mjs /en/pricing     # some pages only
 *
 * Per page: 200, lang="en", self canonical, hreflang fr/en/x-default and the
 * French page linking back, title <= 60, description 130-160, one H1, internal
 * links resolve and stay in English (except articles, legal notice, portal),
 * no French left in text or alt / aria-label / placeholder / title attributes.
 * Unknown EN URLs: 404 + noindex. Exit 1 on any failure. BASE_URL defaults to http://localhost:3000.
 */
import * as cheerio from "cheerio";
import { ROUTE_PAIRS } from "../src/lib/i18n/routes.js";

const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://suzaliconseil.com";
const abs = (path) => (path === "/" ? SITE : `${SITE}${path}`);

// French words that should not appear in English copy (whole words, case-insensitive).
const FRENCH_WORDS = [
  "vous", "nous", "votre", "vos", "notre", "nos", "pour", "avec", "des", "les", "une", "est",
  "sont", "dans", "sur", "rendez-vous", "devis", "réserver", "réservez", "découvrir",
  "entreprise", "équipe", "prospection", "commerciale", "accueil", "être", "très", "aussi",
];
const FRENCH_RE = new RegExp(`(^|[\\s«"'(])(${FRENCH_WORDS.join("|")})(?=[\\s.,;:!?»"')]|$)`, "i");
// Proper names and product names that contain French words and are allowed.
const ALLOWED = [
  /Suzali Conseil/g, /Pack Lancement/g, /Growth Standard/g, /SuzaLink/g, /\(in French\)/g,
  /rue de la Paix/gi, /Île-de-France/g, /Mentions légales/g,
];
// Links that may stay French on English pages.
const FRENCH_OK = [/^\/actualites/, /^\/mentions-legales$/, /^\/portal/];

function frenchIn(text) {
  let clean = text;
  for (const re of ALLOWED) clean = clean.replace(re, " ");
  const m = FRENCH_RE.exec(clean);
  if (!m) return null;
  const i = m.index;
  return clean.slice(Math.max(0, i - 40), i + 50).replace(/\s+/g, " ");
}

const statusCache = new Map();
const articleLinks = new Set();
async function status(path) {
  if (!statusCache.has(path)) {
    const res = await fetch(`${BASE_URL}${path}`, { redirect: "manual" });
    statusCache.set(path, res.status);
  }
  return statusCache.get(path);
}

async function checkPage(enPath) {
  const pair = ROUTE_PAIRS.find((p) => p.en === enPath);
  const problems = [];
  const res = await fetch(`${BASE_URL}${enPath}`, { redirect: "manual" });
  const html = await res.text();
  if (res.status !== 200) return [`status ${res.status}`];
  const $ = cheerio.load(html);

  if ($("html").attr("lang") !== "en") problems.push(`html lang=${$("html").attr("lang")}`);
  const canonical = $('link[rel="canonical"]').attr("href");
  if (canonical !== abs(enPath)) problems.push(`canonical ${canonical}`);
  const alt = Object.fromEntries(
    $('link[rel="alternate"][hreflang]').map((_, el) => [[$(el).attr("hreflang"), $(el).attr("href")]]).get(),
  );
  if (pair && (alt.fr !== abs(pair.fr) || alt.en !== abs(pair.en) || alt["x-default"] !== abs(pair.fr))) {
    problems.push(`hreflang ${JSON.stringify(alt)}`);
  }
  if (pair) {
    const fr = cheerio.load(await (await fetch(`${BASE_URL}${pair.fr}`)).text());
    const back = fr(`link[rel="alternate"][hreflang="en"]`).attr("href");
    if (back !== abs(enPath)) problems.push(`French page ${pair.fr} hreflang en = ${back}`);
  }
  const title = $("head title").first().text();
  if (title.length > 60) problems.push(`title ${title.length} chars: ${title}`);
  const description = $('meta[name="description"]').attr("content") || "";
  if (description.length < 130 || description.length > 160) {
    problems.push(`description ${description.length} chars`);
  }
  const h1 = $("h1").length;
  if (h1 !== 1) problems.push(`${h1} H1`);

  // JSON-LD must parse.
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      JSON.parse($(el).html());
    } catch {
      problems.push("invalid JSON-LD");
    }
  });

  // Internal links.
  const hrefs = new Set(
    $("a[href]")
      .map((_, el) => $(el).attr("href"))
      .get()
      .filter((h) => h.startsWith("/") && !h.startsWith("//"))
      .map((h) => h.split(/[?#]/)[0] || "/"),
  );
  for (const href of hrefs) {
    const englishOk = href === "/en" || href.startsWith("/en/") || FRENCH_OK.some((re) => re.test(href));
    const isSwitch = $(`[data-language-switch] a[href="${href}"]`).length > 0;
    if (!englishOk && !isSwitch) problems.push(`link to French page ${href}`);
    // Articles need the database, absent locally: listed for a check against the live sitemap.
    if (href.startsWith("/actualites/")) {
      articleLinks.add(href);
      continue;
    }
    const code = await status(href);
    if (code !== 200) problems.push(`link ${href} → ${code}`);
  }

  // French leftovers.
  // Content marked lang="fr" (projects stored in French in the database) is French on purpose.
  const attrs = $("[alt], [aria-label], [placeholder], [title]")
    .filter((_, el) => $(el).closest("[lang=fr]").length === 0)
    .map((_, el) => ["alt", "aria-label", "placeholder", "title"].map((a) => $(el).attr(a)).filter(Boolean).join(" | "))
    .get();
  for (const value of attrs) {
    const hit = frenchIn(value);
    if (hit) problems.push(`French in attribute: …${hit}…`);
  }
  $("script, style, noscript, template, [data-language-switch]").remove();
  $("[lang=fr]").remove();
  const text = $("body").text().replace(/\s+/g, " ");
  let rest = text;
  for (let i = 0; i < 5; i++) {
    const hit = frenchIn(rest);
    if (!hit) break;
    problems.push(`French in text: …${hit}…`);
    rest = rest.slice(rest.indexOf(hit.trim().slice(0, 20)) + 20);
  }
  for (const value of [title, description]) {
    const hit = frenchIn(value);
    if (hit) problems.push(`French in title/description: …${hit}…`);
  }
  return problems;
}

async function checkMissing(path) {
  const res = await fetch(`${BASE_URL}${path}`, { redirect: "manual" });
  const html = await res.text();
  const problems = [];
  if (res.status !== 404) problems.push(`status ${res.status} (expected 404)`);
  if (!/<meta name="robots" content="noindex"/.test(html)) problems.push("no noindex");
  return problems;
}

const args = process.argv.slice(2);
const pages = args.length ? args : ROUTE_PAIRS.map((p) => p.en);
const missing = args.length ? [] : ["/en/blog", "/en/actualites", "/en/services/xyz", "/en/mentions-legales"];

let failures = 0;
for (const path of pages) {
  const problems = await checkPage(path);
  console.log(`${problems.length ? "FAIL" : "ok  "} ${path}${problems.map((p) => `\n     - ${p}`).join("")}`);
  failures += problems.length ? 1 : 0;
}
for (const path of missing) {
  const problems = await checkMissing(path);
  console.log(`${problems.length ? "FAIL" : "ok  "} ${path} (404)${problems.map((p) => `\n     - ${p}`).join("")}`);
  failures += problems.length ? 1 : 0;
}
if (articleLinks.size && process.env.ARTICLES_SITEMAP) {
  // ARTICLES_SITEMAP=https://suzaliconseil.com/sitemap.xml : every article link must be a live article.
  const xml = await (await fetch(process.env.ARTICLES_SITEMAP)).text();
  for (const href of articleLinks) {
    if (!xml.includes(`<loc>${SITE}${href}</loc>`)) {
      console.log(`FAIL article link ${href} not in ${process.env.ARTICLES_SITEMAP}`);
      failures += 1;
    }
  }
  console.log(`${articleLinks.size} article links checked against the live sitemap`);
} else if (articleLinks.size) {
  console.log(`${articleLinks.size} article links not checked (set ARTICLES_SITEMAP to check them)`);
}
console.log(`${pages.length + missing.length} URLs checked, ${failures} failing`);
process.exit(failures ? 1 : 0);
