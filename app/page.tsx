"use client";
import * as React from "react";
import { RenderLayout } from "@/lib/render-layout";
import {
  loadActiveLayout,
  resetLayout,
  saveActiveLayout,
} from "@/lib/layout-store";
import { DEFAULT_LAYOUT } from "@/lib/default-layout";
import type { Layout } from "@/lib/layout-schema";
import { AgentPanel } from "@/agent/AgentPanel";
import { NotesProvider, useNotes } from "@/lib/notes-store";
import { SearchProvider } from "@/lib/search-context";
import { NoteDetail } from "@/primitives/NoteDetail";
import { Intro } from "./Intro";

function Inner() {
  const store = useNotes();
  const [layout, setLayout] = React.useState<Layout>(DEFAULT_LAYOUT);
  const [hydrated, setHydrated] = React.useState(false);
  const [panelOpen, setPanelOpen] = React.useState(false);
  const [historyTick, setHistoryTick] = React.useState(0);
  const [fadeKey, setFadeKey] = React.useState(0);
  const [hasInteracted, setHasInteracted] = React.useState(false);

  React.useEffect(() => {
    setLayout(loadActiveLayout());
    setHydrated(true);
  }, []);

  // Cmd/Ctrl + K opens the agent panel.
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPanelOpen(true);
      }
      if (e.key === "Escape") {
        setPanelOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function applyLayout(next: Layout, _source: string) {
    setLayout(next);
    saveActiveLayout(next);
    setHistoryTick((t) => t + 1);
    setFadeKey((k) => k + 1);
    setHasInteracted(true);
  }

  function handleReset() {
    resetLayout();
    setLayout(DEFAULT_LAYOUT);
    setHistoryTick((t) => t + 1);
    setFadeKey((k) => k + 1);
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-[56px] items-center justify-between gap-3 border-b border-chalk bg-bg/85 px-5 backdrop-blur-md">
        <div className="flex items-baseline gap-4">
          <span className="font-serif text-[17px] tracking-tight2">dynamix</span>
          {layout.name && layout.name !== "Home" ? (
            <span className="hidden items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink/40 sm:inline-flex">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {layout.name}
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const n = store.createNote({ title: "Untitled", body: "" });
              store.setOpenNoteId(n.id);
            }}
            className="hidden rounded-full border border-chalk bg-paper px-3 py-1.5 text-xs text-ink/70 hover:border-ink/40 hover:text-ink sm:inline-flex"
            title="new note"
          >
            + new
          </button>
          <button
            onClick={() => setPanelOpen(true)}
            className={`group relative inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-paper hover:bg-ink/90 ${
              hasInteracted ? "" : "pulse-once"
            }`}
            title="shape this interface — ⌘K"
          >
            <span className="text-[13px] leading-none">✱</span>
            <span>shape it</span>
            <kbd className="ml-1 hidden rounded-md bg-paper/15 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-paper/80 group-hover:bg-paper/25 sm:inline">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>

      <div key={fadeKey} className="layout-fade" suppressHydrationWarning>
        {hydrated && store.ready ? <RenderLayout layout={layout} /> : null}
      </div>

      <NoteDetail />

      <AgentPanel
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        currentLayout={layout}
        onLayout={applyLayout}
        onReset={handleReset}
        historyTick={historyTick}
      />

      <Intro onShapeIt={() => setPanelOpen(true)} />
    </>
  );
}

export default function Page() {
  return (
    <NotesProvider>
      <SearchProvider>
        <Inner />
      </SearchProvider>
    </NotesProvider>
  );
}
