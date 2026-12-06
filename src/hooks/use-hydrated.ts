"use client";

import { useEffect, useState } from "react";

/** True after the first client render; use before showing data saved in the browser. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
