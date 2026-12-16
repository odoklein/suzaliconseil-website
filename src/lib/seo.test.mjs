import { test } from "node:test";
import assert from "node:assert/strict";
import { createPageMetadata } from "./seo.js";

const base = { title: "T", description: "D" };

test("a French page with an English pair gets fr, en and x-default alternates", () => {
  const meta = createPageMetadata({ ...base, path: "/services/teleprospection-b2b" });
  assert.equal(meta.alternates.canonical, "https://suzaliconseil.com/services/teleprospection-b2b");
  assert.deepEqual(meta.alternates.languages, {
    fr: "https://suzaliconseil.com/services/teleprospection-b2b",
    en: "https://suzaliconseil.com/en/services/b2b-telemarketing",
    "x-default": "https://suzaliconseil.com/services/teleprospection-b2b",
  });
  assert.equal(meta.openGraph.locale, "fr_FR");
});

test("an English page has its own canonical, the same alternates and the en_US locale", () => {
  const meta = createPageMetadata({ ...base, path: "/en/services/b2b-telemarketing", locale: "en" });
  assert.equal(meta.alternates.canonical, "https://suzaliconseil.com/en/services/b2b-telemarketing");
  assert.equal(meta.alternates.languages.fr, "https://suzaliconseil.com/services/teleprospection-b2b");
  assert.equal(meta.alternates.languages["x-default"], "https://suzaliconseil.com/services/teleprospection-b2b");
  assert.equal(meta.openGraph.locale, "en_US");
});

test("the two home pages pair up with the bare domain for French", () => {
  const meta = createPageMetadata({ ...base, path: "/en", locale: "en" });
  assert.equal(meta.alternates.canonical, "https://suzaliconseil.com/en");
  assert.equal(meta.alternates.languages.fr, "https://suzaliconseil.com");
});

test("a page without an English version has no language alternates", () => {
  const meta = createPageMetadata({ ...base, path: "/mentions-legales" });
  assert.equal(meta.alternates.languages, undefined);
  assert.deepEqual(Object.keys(meta.alternates), ["canonical"]);
});
