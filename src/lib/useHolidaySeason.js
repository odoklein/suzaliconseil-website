"use client";

import { useSyncExternalStore } from "react";
import { isHolidaySeason } from "./holiday-season";

const subscribe = () => () => {};

/*
 * The server's answer (build date) during hydration, then the browser's own
 * clock, so a page prerendered in December drops the season on 5 January
 * without a redeploy and without a hydration mismatch.
 */
export default function useHolidaySeason(fromServer = false) {
  return useSyncExternalStore(subscribe, () => isHolidaySeason(), () => fromServer);
}
