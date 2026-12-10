"use client";

import { useSyncExternalStore } from "react";

type CopyrightYearProps = {
  fallback: number;
};

const subscribe = () => () => {};

/**
 * The footer year is resolved on the client so the page can stay fully static.
 * The server snapshot is the documented fallback (2026); after hydration the
 * client snapshot upgrades it to the current year.
 */
export function CopyrightYear({ fallback }: CopyrightYearProps) {
  const year = useSyncExternalStore(
    subscribe,
    () => Math.max(new Date().getFullYear(), fallback),
    () => fallback,
  );

  return <>{year}</>;
}
