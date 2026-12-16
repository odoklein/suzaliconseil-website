import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ROUTE_PAIRS,
  localeFromPath,
  localizedPath,
  switchPath,
  alternatesFor,
} from "./routes.js";
import { isSpamPath } from "../spam-urls.js";

test("switchPath maps a French service page to its English pair", () => {
  assert.equal(switchPath("/services/teleprospection-b2b", "en"), "/en/services/b2b-telemarketing");
});

test("switchPath tolerates a trailing slash on English pages", () => {
  assert.equal(switchPath("/en/services/b2b-telemarketing/", "fr"), "/services/teleprospection-b2b");
});

test("switchPath ignores the query string", () => {
  assert.equal(switchPath("/offres?utm_source=x", "en"), "/en/pricing");
});

test("switchPath sends pages without a pair to the target home", () => {
  assert.equal(switchPath("/actualites/un-article", "en"), "/en");
  assert.equal(switchPath("/mentions-legales", "en"), "/en");
});

test("switchPath maps the two home pages", () => {
  assert.equal(switchPath("/en", "fr"), "/");
  assert.equal(switchPath("/", "en"), "/en");
});

test("switchPath to the current locale keeps the page", () => {
  assert.equal(switchPath("/contact", "fr"), "/contact");
  assert.equal(switchPath("/en/team", "en"), "/en/team");
});

test("localizedPath gives the English path, or the English home when there is none", () => {
  assert.equal(localizedPath("/contact", "en"), "/en/contact");
  assert.equal(localizedPath("/actualites", "en"), "/en");
  assert.equal(localizedPath("/actualites", "fr"), "/actualites");
});

test("localizedPath keeps a hash", () => {
  assert.equal(localizedPath("/offres#starter", "en"), "/en/pricing#starter");
});

test("localeFromPath only treats /en and /en/... as English", () => {
  assert.equal(localeFromPath("/en"), "en");
  assert.equal(localeFromPath("/en/pricing"), "en");
  assert.equal(localeFromPath("/enterprise"), "fr");
  assert.equal(localeFromPath("/"), "fr");
});

test("alternatesFor returns the pair from either side, null without one", () => {
  assert.deepEqual(alternatesFor("/equipe"), { fr: "/equipe", en: "/en/team" });
  assert.deepEqual(alternatesFor("/en/team"), { fr: "/equipe", en: "/en/team" });
  assert.equal(alternatesFor("/mentions-legales"), null);
});

test("ROUTE_PAIRS: 26 pairs, English under /en, no duplicates", () => {
  assert.equal(ROUTE_PAIRS.length, 26);
  for (const { en } of ROUTE_PAIRS) assert.ok(en === "/en" || en.startsWith("/en/"), en);
  assert.equal(new Set(ROUTE_PAIRS.map((p) => p.fr)).size, 26);
  assert.equal(new Set(ROUTE_PAIRS.map((p) => p.en)).size, 26);
});

test("/en is not treated as a spam URL", () => {
  assert.equal(isSpamPath("/en"), false);
  assert.equal(isSpamPath("/en/"), false);
});

test("switchPath on the build-time 404 path goes to the home pages", () => {
  // global-not-found is prerendered at /_not-found: its switch must not link there.
  assert.equal(switchPath("/_not-found", "fr"), "/");
  assert.equal(switchPath("/_not-found", "en"), "/en");
});
