"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

// This Client Component wrapper is needed because `ssr: false` can only be
// used inside a Client Component, not directly in a Server Component (layout.tsx).
const CustomCursor = dynamic(
  () =>
    import("@/components/ui/custom-cursor").then((m) => ({
      default: m.CustomCursor,
    })),
  { ssr: false },
);

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia("(pointer: fine)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getServerSnapshot() {
  return false;
}

export function CursorLoader() {
  const hasFinePointer = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (!hasFinePointer) return null;
  return <CustomCursor />;
}
