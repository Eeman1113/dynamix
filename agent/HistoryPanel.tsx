"use client";
import * as React from "react";
import { loadHistory, type HistoryEntry } from "@/lib/layout-store";
import type { Layout } from "@/lib/layout-schema";

type Props = {
  onPick: (layout: Layout) => void;
  tick: number;
};

function relativeTime(iso: string): string {
  const d = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - d) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function HistoryPanel({ onPick, tick }: Props) {
  const [entries, setEntries] = React.useState<HistoryEntry[]>([]);
  React.useEffect(() => {
    setEntries(loadHistory());
  }, [tick]);

  if (entries.length === 0) {
    return (
      <p className="text-[11px] text-ink/45">
        nothing here yet. every layout you apply gets stashed for rollback.
      </p>
    );
  }

  return (
    <ul className="space-y-1.5">
      {entries.map((e, i) => (
        <li
          key={`${e.at}-${i}`}
          className="group flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 hover:bg-chalk/40"
        >
          <div className="min-w-0">
            <div className="text-[13px] font-medium">{e.layout.name}</div>
            <div className="line-clamp-1 text-[11px] text-ink/45">
              {e.layout.intent}
            </div>
            <div className="text-[10px] text-ink/35">{relativeTime(e.at)}</div>
          </div>
          <button
            onClick={() => onPick(e.layout)}
            className="shrink-0 rounded-full border border-transparent px-3 py-1 text-[11px] text-ink/60 group-hover:border-chalk group-hover:bg-paper group-hover:text-ink"
          >
            restore
          </button>
        </li>
      ))}
    </ul>
  );
}
