import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False during the server render and the first client render, true afterwards. Use it before
 * showing anything read from browser storage, so server and client HTML match.
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
