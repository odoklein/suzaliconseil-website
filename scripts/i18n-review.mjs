#!/usr/bin/env node
/**
 * Review material for the English pages: a Markdown file with, for each page
 * pair, the English text next to the French text (title, description, H1-H3,
 * paragraphs and list items, in page order), and full-page screenshots.
 *
 *   node scripts/i18n-review.mjs [--out seo-reports/i18n/en-copy.md] [--screens <dir>]
 *
 * Needs a running server (BASE_URL, default http://localhost:3000).
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import * as cheerio from "cheerio";
import { ROUTE_PAIRS } from "../src/lib/i18n/routes.js";

const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const out = opt("--out", "seo-reports/i18n/en-copy.md");
const screens = opt("--screens", null);

async function blocks(path) {
  const $ = cheerio.load(await (await fetch(`${BASE_URL}${path}`)).text());
  const title = $("head title").first().text();
  const description = $('meta[name="description"]').attr("content") || "";
  $("header, footer, script, style, noscript, [data-language-switch], [aria-hidden=true]").remove();
  const items = [];
  $("main")
    .find("h1, h2, h3, p, li, summary, dt, dd, button, a[class*='btn'], label")
    .each((_, el) => {
      if ($(el).find("p, li, h1, h2, h3").length) return; // keep leaves only
      const text = $(el).text().replace(/\s+/g, " ").trim();
      if (text && items.at(-1)?.text !== text) items.push({ tag: el.tagName, text });
    });
  return { title, description, items };
}

const md = [
  "# English pages — text for review",
  "",
  "For each page: the English text first, the French text under it. Figures, prices and names must match.",
  "Generated from the rendered pages; navigation and footer are left out (they are the same on every page).",
  "",
];
for (const pair of ROUTE_PAIRS) {
  const [en, fr] = await Promise.all([blocks(pair.en), blocks(pair.fr)]);
  md.push(`## ${pair.en}  ←  ${pair.fr}`, "");
  md.push(`- **Title** (${en.title.length} chars): ${en.title}`, `  - FR: ${fr.title}`);
  md.push(`- **Description** (${en.description.length} chars): ${en.description}`, `  - FR: ${fr.description}`, "");
  md.push("<details><summary>Page text</summary>", "", "| English | Français |", "|---|---|");
  const rows = Math.max(en.items.length, fr.items.length);
  const cell = (b) => (b ? `${b.tag === "h1" || b.tag === "h2" ? "**" : ""}${b.text.replace(/\|/g, "\\|")}${b.tag === "h1" || b.tag === "h2" ? "**" : ""}` : "");
  for (let i = 0; i < rows; i++) md.push(`| ${cell(en.items[i])} | ${cell(fr.items[i])} |`);
  md.push("", "</details>", "");
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, md.join("\n"));
console.log(`${ROUTE_PAIRS.length} pages written to ${out}`);

if (screens) {
  // Playwright is installed globally in this environment (require resolves it, ESM import does not).
  const { chromium } = (await import("node:module")).createRequire(import.meta.url)("playwright");
  mkdirSync(screens, { recursive: true });
  const browser = await chromium.launch();
  for (const [label, viewport] of [["desktop", { width: 1280, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    for (const pair of ROUTE_PAIRS) {
      await page.goto(`${BASE_URL}${pair.en}`, { waitUntil: "networkidle" });
      // Reveal-on-scroll content: scroll through the page once so everything is visible.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(400);
      const name = `${pair.en.replace(/^\//, "").replace(/\//g, "_") || "en"}-${label}.png`;
      await page.screenshot({ path: join(screens, name), fullPage: true });
    }
    await page.close();
  }
  await browser.close();
  console.log(`screenshots in ${screens}`);
}
