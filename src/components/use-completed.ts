"use client";

import { useSyncExternalStore } from "react";
import { PROGRESS_KEY, loadCompleted, markComplete } from "@/engine/progress/progress";

// Progress hook that subscribes to localStorage. SSR renders it as empty (not completed),
// and after mount useSyncExternalStore swaps in the real value (no hydration mismatch).

const EVENT = "ai-primer:progress-changed";
const EMPTY: readonly string[] = [];

let cacheRaw: string | null = null;
let cacheParsed: readonly string[] = EMPTY;

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

// With cookies blocked, reading window.localStorage throws, and a throw here would take the
// whole page down. Progress is then kept only until the page is reloaded.
function getSnapshot(): readonly string[] {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (raw !== cacheRaw) {
      cacheRaw = raw;
      cacheParsed = loadCompleted(window.localStorage);
    }
  } catch {
    // cacheParsed holds what was completed on this page.
  }
  return cacheParsed;
}

function getServerSnapshot(): readonly string[] {
  return EMPTY;
}

export function useCompleted(): readonly string[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function markCompleteClient(lessonId: string): void {
  try {
    markComplete(window.localStorage, lessonId);
  } catch {
    if (!cacheParsed.includes(lessonId)) cacheParsed = [...cacheParsed, lessonId];
  }
  window.dispatchEvent(new Event(EVENT));
}
