import { test } from "node:test";
import assert from "node:assert/strict";
import {
  getOfferCategories,
  getStarterOffer,
  getOfferTermsEn,
  formatEurosLocalized,
  localizeOffer,
} from "./offers-en.js";
import { ALL_OFFERS, OFFER_CATEGORIES } from "../offers-catalog.js";
import { OFFER_PRICING } from "../offers-pricing-meta.js";

const digits = (s) => String(s).replace(/\D/g, "");

test("every offer has an English text, with the same amount as the French one", () => {
  for (const offer of ALL_OFFERS) {
    const en = localizeOffer(offer, "en");
    assert.notEqual(en.description, offer.description, offer.id);
    assert.equal(en.features.length, offer.features.length, offer.id);
    if (/\d/.test(offer.price)) assert.equal(digits(en.price), digits(offer.price), offer.id);
    assert.equal(digits(en.billing), digits(offer.billing), `${offer.id} billing`);
  }
});

test("French offers are returned untouched", () => {
  assert.equal(getOfferCategories("fr"), OFFER_CATEGORIES);
  assert.equal(localizeOffer(ALL_OFFERS[1], "fr"), ALL_OFFERS[1]);
});

test("English service links point to English pages", () => {
  assert.equal(getStarterOffer("en").serviceHref, "/en/services/outsourced-b2b-marketing");
  for (const c of getOfferCategories("en")) {
    for (const s of c.sections) for (const o of s.offers) if (o.serviceHref) assert.match(o.serviceHref, /^\/en\//);
  }
});

test("English terms use the catalogue amounts", () => {
  const { GROWTH_STANDARD, VENTE_AU_RDV } = getOfferTermsEn();
  assert.equal(GROWTH_STANDARD.monthly, formatEurosLocalized(OFFER_PRICING["contact-growth-standard"].amount, "en"));
  assert.equal(GROWTH_STANDARD.perRdv, "€150");
  assert.equal(GROWTH_STANDARD.line, "€1,590 excl. VAT per month + €150 excl. VAT per validated meeting that takes place");
  assert.equal(VENTE_AU_RDV.line, "€599 excl. VAT setup + €55 excl. VAT per meeting");
});

test("euro amounts are formatted per language", () => {
  assert.equal(formatEurosLocalized(1590, "en"), "€1,590");
  assert.equal(formatEurosLocalized(1590, "fr"), `${new Intl.NumberFormat("fr-FR").format(1590)} €`);
});
