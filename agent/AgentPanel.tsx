"use client";
import * as React from "react";
import { ChatPanel } from "./ChatPanel";
import { MoodPicker } from "./MoodPicker";
import { HistoryPanel } from "./HistoryPanel";
import type { Layout } from "@/lib/layout-schema";

type Props = {
  open: boolean;
  onClose: () => void;
  currentLayout: Layout;
  onLayout: (layout: Layout, source: string) => void;
  onReset: () => void;
  historyTick: number;
};

export function AgentPanel({
  open,
  onClose,
  currentLayout,
  onLayout,
  onReset,
  historyTick,
}: Props) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-40 flex items-stretch justify-end bg-ink/30 fade-in"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col bg-bg shadow-lift slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-chalk bg-bg/95 px-5 py-3 backdrop-blur">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-ink/45">
              agent
            </div>
            <h2 className="font-serif text-xl tracking-tight2">
              shape this interface
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onReset}
              className="rounded-full border border-chalk bg-paper px-3 py-1 text-xs text-ink/70 hover:border-ink/30"
              title="back to default"
            >
              reset
            </button>
            <button
              onClick={onClose}
              className="rounded-full bg-ink px-3 py-1 text-xs text-paper hover:bg-ink/90"
            >
              close
              <kbd className="ml-1.5 text-[10px] text-paper/60">esc</kbd>
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-7 overflow-y-auto px-5 py-5">
          <MoodPicker
            currentLayout={currentLayout}
            onPick={(l, s) => onLayout(l, s)}
          />
          <div className="h-px bg-chalk" />
          <ChatPanel currentLayout={currentLayout} onLayout={onLayout} />
          <div className="h-px bg-chalk" />
          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50">
              history
            </div>
            <HistoryPanel
              onPick={(l) => onLayout(l, "history")}
              tick={historyTick}
            />
          </div>
          <div className="h-px bg-chalk" />
          <details className="rounded-xl border border-chalk bg-paper p-4">
            <summary className="cursor-pointer text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/50">
              current layout JSON
            </summary>
            <pre className="mt-3 max-h-96 overflow-auto text-[11px] leading-relaxed text-ink/70">
{JSON.stringify(currentLayout, null, 2)}
            </pre>
          </details>
        </div>
      </div>
    </div>
  );
}
