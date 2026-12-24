import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/*
 * The year written in the server HTML during hydration, then the browser's own
 * clock: a page prerendered in December shows the new year from 1 January
 * without a redeploy and without a hydration mismatch (React error #418).
 */
export default function useCurrentYear(fromServer) {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => fromServer);
}
