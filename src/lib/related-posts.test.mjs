import { test } from "node:test";
import assert from "node:assert/strict";
import { pickRelatedPosts } from "./related-posts.js";

const PRIX = "prix-d-une-agence-de-prospection-b2b-combien-compter";
const FORFAIT = "forfait-ou-paiement-au-rendez-vous-quel-modele-choisir";
const COMPARATIF = "agences-de-prospection-b2b-en-france-le-comparatif";
const COUT = "internaliser-ou-externaliser-sa-prospection-le-vrai-cout";
const post = (slug, topic = "commercial") => ({ slug, topic });
const slugs = (list) => list.map((p) => p.slug);

// Newest first, as the page query returns them.
const POSTS = [
  post("recent-1"),
  post("recent-digital", "digital"),
  post("recent-2"),
  post("recent-3"),
  post("recent-4"),
  post(FORFAIT),
  post(COMPARATIF),
  post(COUT),
  post(PRIX),
];

test("an article with chosen related articles shows them first, in order", () => {
  assert.deepEqual(slugs(pickRelatedPosts(post(PRIX), POSTS)), [FORFAIT, COMPARATIF, COUT]);
});

test("an article without chosen ones shows the three latest of its topic", () => {
  assert.deepEqual(slugs(pickRelatedPosts(post("recent-1"), POSTS)), ["recent-2", "recent-3", "recent-4"]);
});

test("missing chosen articles are replaced by the latest ones", () => {
  const withoutForfait = POSTS.filter((p) => p.slug !== FORFAIT);
  assert.deepEqual(slugs(pickRelatedPosts(post(PRIX), withoutForfait)), [COMPARATIF, COUT, "recent-1"]);
});

test("a merged article is never proposed", () => {
  const merged = { [COMPARATIF]: "/services/x", "recent-2": "/services/y" };
  assert.deepEqual(slugs(pickRelatedPosts(post(PRIX), POSTS, merged)), [FORFAIT, COUT, "recent-1"]);
});

test("the old random suffix does not break the chosen links", () => {
  const pme = post("prospection-commerciale-pme-les-strategies-incontournables-mmix31os");
  assert.deepEqual(slugs(pickRelatedPosts(pme, [...POSTS, pme])), [COUT, FORFAIT, "recent-1"]);
});
