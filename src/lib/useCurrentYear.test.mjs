import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import useCurrentYear from "./useCurrentYear.js";

function Year({ fromServer }) {
  return createElement("p", null, useCurrentYear(fromServer));
}

// React hydrates with the same snapshot as renderToString: if it ignored
// `fromServer`, a page built in 2026 would mismatch in a 2027 browser (#418).
test("the first render uses the year of the server HTML, not the current clock", () => {
  assert.equal(renderToString(createElement(Year, { fromServer: 1999 })), "<p>1999</p>");
});
