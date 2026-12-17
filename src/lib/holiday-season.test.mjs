import { test } from "node:test";
import assert from "node:assert/strict";
import { isHolidaySeason } from "./holiday-season.js";

test("the season starts on 17 December 2026, Paris time", () => {
  assert.equal(isHolidaySeason(new Date("2026-12-16T22:59:59Z")), false);
  assert.equal(isHolidaySeason(new Date("2026-12-16T23:00:00Z")), true);
});

test("the season covers Christmas and New Year", () => {
  assert.equal(isHolidaySeason(new Date("2026-12-25T12:00:00Z")), true);
  assert.equal(isHolidaySeason(new Date("2027-01-01T00:30:00+01:00")), true);
});

test("4 January 2027 is the last day, Paris time", () => {
  assert.equal(isHolidaySeason(new Date("2027-01-04T23:59:59+01:00")), true);
  assert.equal(isHolidaySeason(new Date("2027-01-05T00:00:00+01:00")), false);
  assert.equal(isHolidaySeason(Date.parse("2027-02-01T00:00:00Z")), false);
});
