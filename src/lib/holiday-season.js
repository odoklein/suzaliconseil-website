/*
 * Holiday season on the homepage hero (owner's decision of 2026-12-17: from
 * that day until 4 January 2027 included, Paris time). Outside this window the
 * hero is exactly the usual one. After 4 January the code can be removed.
 *
 * The homepage is prerendered at build time, so the server decides with the
 * build date and the browser re-checks with its own clock (see AgendaField):
 * a page built in December stops showing the season on 5 January even without
 * a new deploy.
 */
export const HOLIDAY_START = Date.parse("2026-12-17T00:00:00+01:00");
export const HOLIDAY_END = Date.parse("2027-01-05T00:00:00+01:00"); // exclusive

export function isHolidaySeason(now = Date.now()) {
  const t = typeof now === "number" ? now : now.getTime();
  return t >= HOLIDAY_START && t < HOLIDAY_END;
}
