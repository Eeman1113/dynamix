"use client";
import * as React from "react";
import { requestVariations } from "./api-client";
import type { Layout } from "@/lib/layout-schema";
import { RenderLayout } from "@/lib/render-layout";

type Props = {
  currentLayout?: Layout;
  onPick: (layout: Layout, source: string) => void;
};

const MOODS: { id: string; label: string; hint: string; glyph: string }[] = [
  { id: "focus", label: "Focus", hint: "one thing at a time", glyph: "◎" },
  { id: "journal", label: "Journal", hint: "writing first", glyph: "✎" },
  { id: "plan", label: "Plan", hint: "see the day", glyph: "▦" },
  { id: "browse", label: "Browse", hint: "everything at once", glyph: "▤" },
  { id: "graph", label: "Map", hint: "the shape of it all", glyph: "✱" },
  { id: "calm", label: "Calm", hint: "less, please", glyph: "○" },
];

export function MoodPicker({ currentLayout, onPick }: Props) {
  const [activeMood, setActiveMood] = React.useState<string | null>(null);
  const [variations, setVariations] = React.useState<Layout[] | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [source, setSource] = React.useState<string | null>(null);

  async function tap(mood: string) {
    setActiveMood(mood);
    setLoading(true);
    setVariations(null);
    try {
      const res = await requestVariations({ mood, currentLayout });
      setVariations(res.variations);
      setSource(res.source);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50">
          tap how today should feel
        </div>
        <div className="grid grid-cols-3 gap-2">
          {MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => tap(m.id)}
              disabled={loading}
              className={`group flex flex-col items-start rounded-xl border px-3 py-3 text-left transition ${
                activeMood === m.id
                  ? "border-ink bg-ink text-paper"
                  : "border-chalk bg-paper hover:border-ink/30"
              } disabled:opacity-50`}
            >
              <span
                className={`text-base leading-none ${activeMood === m.id ? "text-paper" : "text-ink/55"}`}
              >
                {m.glyph}
              </span>
              <span className="mt-2 text-[13px] font-medium">{m.label}</span>
              <span
                className={`text-[10px] ${activeMood === m.id ? "text-paper/70" : "text-ink/40"}`}
              >
                {m.hint}
              </span>
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="space-y-2">
          <p className="text-[11px] text-ink/45">
            generating 3 ways to feel "{activeMood}"…
          </p>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-xl border border-chalk bg-chalk-soft/40"
              />
            ))}
          </div>
        </div>
      )}

      {variations && variations.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[11px] text-ink/45">
              pick one — it becomes your home.
            </p>
            {source ? (
              <span className="rounded-full bg-chalk-soft px-2 py-0.5 text-[10px] uppercase tracking-wider text-ink/45">
                {source}
              </span>
            ) : null}
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {variations.map((v, i) => (
              <button
                key={i}
                onClick={() => onPick(v, source ?? "variations")}
                className="group relative overflow-hidden rounded-xl border border-chalk bg-paper text-left shadow-soft transition hover:border-ink/40 hover:shadow-lift"
              >
                <div className="border-b border-chalk px-3 py-2">
                  <div className="text-[12px] font-medium">{v.name}</div>
                  <div className="line-clamp-1 text-[10px] text-ink/45">
                    {v.intent}
                  </div>
                </div>
                <div
                  className="pointer-events-none origin-top-left p-2"
                  style={{ transform: "scale(0.32)", transformOrigin: "top left", width: "312%", height: 280 }}
                >
                  <div className="overflow-hidden">
                    <RenderLayout layout={v} />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-paper via-paper/95 to-transparent py-2 text-[11px] text-ink/60 transition group-hover:text-accent">
                  use this →
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
