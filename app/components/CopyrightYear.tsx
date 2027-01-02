"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}

function getYear() {
  return new Date().getFullYear();
}

// Prerendered HTML may be cached across New Year's Day.
function getServerSnapshot() {
  return null;
}

export default function CopyrightYear() {
  const year = useSyncExternalStore<number | null>(
    subscribe,
    getYear,
    getServerSnapshot
  );

  // Replace the prerendered fallback on hydration, even if its year is stale.
  return year === null ? (
    <span key="prerendered" suppressHydrationWarning>{getYear()}</span>
  ) : (
    <span key="current">{year}</span>
  );
}
