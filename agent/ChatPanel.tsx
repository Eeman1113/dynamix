"use client";
import * as React from "react";
import { requestSingleLayout } from "./api-client";
import type { Layout } from "@/lib/layout-schema";

type Props = {
  currentLayout: Layout;
  onLayout: (layout: Layout, source: string) => void;
};

const SUGGESTIONS = [
  "calm it down — one thing on screen",
  "I'm a student, give me a study dashboard",
  "kanban for the day",
  "graph of everything I've written",
  "journal-first home, big serif",
];

export function ChatPanel({ currentLayout, onLayout }: Props) {
  const [intent, setIntent] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [lastSource, setLastSource] = React.useState<string | null>(null);
  const [lastError, setLastError] = React.useState<string | null>(null);

  async function submit(text: string) {
    if (!text.trim()) return;
    setLoading(true);
    setLastError(null);
    try {
      const res = await requestSingleLayout({ intent: text, currentLayout });
      setLastSource(res.source);
      if (res.error) setLastError(res.error);
      if (res.layout) onLayout(res.layout, res.source);
    } catch (err: unknown) {
      setLastError(err instanceof Error ? err.message : "request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50">
        or describe what you want
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(intent);
        }}
        className="relative"
      >
        <input
          value={intent}
          onChange={(e) => setIntent(e.target.value)}
          placeholder="e.g. 'a calm journal, big serif font'"
          className="w-full rounded-full border border-chalk bg-paper px-4 py-2.5 pr-24 text-sm outline-none placeholder:text-ink/35 focus:border-ink/40"
        />
        <button
          type="submit"
          disabled={loading || !intent.trim()}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-ink px-3 py-1.5 text-xs text-paper hover:bg-ink/90 disabled:opacity-30"
        >
          {loading ? "…" : "rewrite"}
        </button>
      </form>
      <div className="flex flex-wrap gap-1.5">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => {
              setIntent(s);
              submit(s);
            }}
            disabled={loading}
            className="rounded-full border border-chalk bg-paper px-3 py-1 text-[11px] text-ink/60 hover:border-ink/30 hover:text-ink disabled:opacity-50"
          >
            {s}
          </button>
        ))}
      </div>
      {(lastSource || lastError) && (
        <p className="text-[11px] text-ink/45">
          {lastSource ? `source: ${lastSource}` : null}
          {lastError ? ` — ${lastError}` : null}
        </p>
      )}
    </div>
  );
}
