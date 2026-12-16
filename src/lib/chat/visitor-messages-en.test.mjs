import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { toVisitorLanguage } from "./visitor-messages-en.js";

// Every French text the chat server can send to a visitor (errors and system notices).
function serverTexts() {
  const src = readFileSync(new URL("./visitor.js", import.meta.url), "utf8");
  const errors = [...src.matchAll(/fail\(\s*"([^"]+)"/g)].map((m) => m[1]);
  const notices = [...src.matchAll(/^(?:export )?const [A-Z_]+ =\s*\n?\s*"([^"]+)";/gm)].map((m) => m[1]);
  return [...new Set([...errors, ...notices])];
}

test("every server message has an English version", () => {
  const texts = serverTexts();
  assert.ok(texts.length >= 9, `found ${texts.length}`);
  for (const text of texts) {
    const en = toVisitorLanguage(text, "en");
    assert.notEqual(en, text, `no English for: ${text}`);
  }
});

test("French visitors get the server text unchanged", () => {
  assert.equal(toVisitorLanguage("Adresse email invalide.", "fr"), "Adresse email invalide.");
});

test("an unknown text is returned unchanged", () => {
  assert.equal(toVisitorLanguage("Bonjour, je suis Marie du support.", "en"), "Bonjour, je suis Marie du support.");
});

test("a known error is translated", () => {
  assert.equal(toVisitorLanguage("Adresse email invalide.", "en"), "Invalid email address.");
});
