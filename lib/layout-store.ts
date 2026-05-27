"use client";
import type { Layout } from "./layout-schema";
import { DEFAULT_LAYOUT } from "./default-layout";

const LAYOUT_KEY = "dynamix:active-layout";
const HISTORY_KEY = "dynamix:layout-history";

export function loadActiveLayout(): Layout {
  if (typeof window === "undefined") return DEFAULT_LAYOUT;
  try {
    const raw = window.localStorage.getItem(LAYOUT_KEY);
    if (!raw) return DEFAULT_LAYOUT;
    return JSON.parse(raw) as Layout;
  } catch {
    return DEFAULT_LAYOUT;
  }
}

export function saveActiveLayout(layout: Layout): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout));
  // history
  const hist = loadHistory();
  hist.unshift({ at: new Date().toISOString(), layout });
  window.localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(hist.slice(0, 20)),
  );
}

export function resetLayout(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(LAYOUT_KEY);
}

export type HistoryEntry = { at: string; layout: Layout };

export function loadHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as HistoryEntry[];
  } catch {
    return [];
  }
}
