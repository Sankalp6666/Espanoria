"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The address's ?query (e.g. "?interest=summer-camp"), read in the browser so
 * pages can stay pre-built. Empty during pre-rendering.
 */
export function useSearch(): string {
  return useSyncExternalStore(subscribe, () => window.location.search, () => "");
}
