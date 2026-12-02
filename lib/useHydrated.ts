"use client";

import { useEffect, useState } from "react";

/** True only after the client has mounted, so date/time text never mismatches SSR. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
