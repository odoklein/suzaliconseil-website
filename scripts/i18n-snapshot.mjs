#!/usr/bin/env node
/**
 * Snapshot of the French pages' rendered output, to prove the FR/EN work
 * changes nothing on the French side except the added hreflang links.
 *
 *   node scripts/i18n-snapshot.mjs --out seo-reports/i18n/baseline-fr.json
 *   node scripts/i18n-snapshot.mjs --compare seo-reports/i18n/baseline-fr.json
 *
 * Needs a running server (`npm run build && npm start`). BASE_URL defaults to http://localhost:3000.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import * as cheerio from "cheerio";

const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");

// Same list as STATIC_ROUTES in src/lib/sitemap-entries.js, read from source
// so the script needs no Next.js aliases.
function staticRoutes() {
  const src = readFileSync(new URL("../src/lib/sitemap-entries.js", import.meta.url), "utf8");
  const block = src.slice(src.indexOf("STATIC_ROUTES"), src.indexOf("];", src.indexOf("STATIC_ROUTES")));
  return [...block.matchAll(/\["(\/[^"]*)"/g)].map((m) => m[1]).filter((p) => !p.startsWith("/en"));
}

function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, sortKeys(value[k])]));
  }
  return value;
}

function extract(html, status) {
  const $ = cheerio.load(html);
  // The FR | EN switch is a planned addition on every page: left out of the comparison.
  $("[data-language-switch]").remove();
  const meta = (sel) => $(sel).attr("content") ?? null;
  const social = {};
  $('meta[property^="og:"], meta[name^="twitter:"]').each((_, el) => {
    const key = $(el).attr("property") || $(el).attr("name");
    social[key] = [...(social[key] || []), $(el).attr("content")];
  });
  const jsonLd = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      jsonLd.push(sortKeys(JSON.parse($(el).html())));
    } catch {
      jsonLd.push("INVALID JSON-LD");
    }
  });
  const hreflang = $('link[rel="alternate"][hreflang]')
    .map((_, el) => `${$(el).attr("hreflang")} ${$(el).attr("href")}`)
    .get()
    .sort();
  const links = [...new Set($("a[href]").map((_, el) => $(el).attr("href")).get())].sort();
  const attrs = $("[alt], [aria-label], [placeholder]")
    .map((_, el) => ["alt", "aria-label", "placeholder"].map((a) => $(el).attr(a)).filter(Boolean).join(" / "))
    .get();
  $("script, style, noscript, template").remove();
  const text = $("body").text().replace(/\s+/g, " ").trim();
  return {
    status,
    lang: $("html").attr("lang") ?? null,
    title: $("head title").first().text(),
    description: meta('meta[name="description"]'),
    canonical: $('link[rel="canonical"]').attr("href") ?? null,
    robots: meta('meta[name="robots"]'),
    social: sortKeys(social),
    h1: $("h1").map((_, el) => $(el).text().replace(/\s+/g, " ").trim()).get(),
    jsonLd,
    links,
    attrs,
    text,
    hreflang,
  };
}

async function fetchPage(path) {
  const res = await fetch(`${BASE_URL}${path}`, { redirect: "manual" });
  const body = res.status >= 300 && res.status < 400 ? `<html><body>${res.headers.get("location")}</body></html>` : await res.text();
  return { status: res.status, html: body };
}

async function snapshot() {
  const paths = [...staticRoutes(), "/mentions-legales", "/this-page-does-not-exist"];
  const list = await fetchPage("/actualites");
  const article = cheerio
    .load(list.html)('a[href^="/actualites/"]')
    .map((_, el) => cheerio.load(list.html)(el).attr("href"))
    .get()[0];
  if (article) paths.push(article);
  const result = {};
  for (const path of paths) {
    const { status, html } = await fetchPage(path);
    result[path] = extract(html, status);
  }
  return result;
}

function diff(base, current) {
  const lines = [];
  for (const path of Object.keys(base)) {
    if (!current[path]) {
      lines.push(`${path}: missing`);
      continue;
    }
    for (const field of Object.keys(base[path])) {
      if (field === "hreflang") continue;
      const a = JSON.stringify(base[path][field]);
      const b = JSON.stringify(current[path][field]);
      if (a !== b) lines.push(`${path} [${field}]\n  - ${a.slice(0, 400)}\n  + ${b.slice(0, 400)}`);
    }
  }
  return lines;
}

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const cmpIdx = args.indexOf("--compare");
const current = await snapshot();

if (outIdx >= 0) {
  const file = args[outIdx + 1];
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(current, null, 2)}\n`);
  console.log(`${Object.keys(current).length} pages written to ${file}`);
}
if (cmpIdx >= 0) {
  const base = JSON.parse(readFileSync(args[cmpIdx + 1], "utf8"));
  const lines = diff(base, current);
  if (lines.length) {
    console.log(lines.join("\n"));
    console.log(`${lines.length} differences`);
    process.exit(1);
  }
  console.log(`${Object.keys(base).length} pages, 0 differences`);
}
