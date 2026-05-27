"use client";
import * as React from "react";
import { useNotes } from "@/lib/notes-store";

export type DailyJournalProps = {
  title?: string;
  entries?: number;
  feel?: "quiet" | "normal" | "loud";
};

const feelMap = {
  quiet: "font-sans text-sm",
  normal: "font-sans text-base",
  loud: "font-serif text-lg",
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function DailyJournal({
  title = "Journal",
  entries = 3,
  feel = "normal",
}: DailyJournalProps) {
  const store = useNotes();
  const [draft, setDraft] = React.useState("");
  const journal = store.notes
    .filter((n) => n.kind === "journal")
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, entries);

  function addEntry() {
    const text = draft.trim();
    if (!text) return;
    const date = todayISO();
    store.createNote({
      title: `Daily — ${date}`,
      body: text,
      kind: "journal",
      tags: ["daily"],
    });
    setDraft("");
  }

  return (
    <section className="rounded-2xl border border-chalk bg-paper p-6 shadow-soft">
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">
          {title}
        </h3>
        <span className="text-[11px] text-ink/35">{todayISO()}</span>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addEntry();
        }}
        className="mb-5 space-y-2"
      >
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="one paragraph or nothing."
          rows={3}
          className={`w-full resize-none rounded-lg border border-chalk bg-bg p-3 outline-none placeholder:text-ink/35 focus:border-ink/40 ${feelMap[feel]}`}
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="rounded-full bg-ink px-4 py-1.5 text-xs text-paper hover:bg-ink/90 disabled:opacity-30"
        >
          add entry
        </button>
      </form>
      <div className={`space-y-6 ${feelMap[feel]}`}>
        {journal.map((n) => (
          <article key={n.id}>
            <header className="mb-1 text-[10px] uppercase tracking-wider text-ink/40">
              {n.updatedAt}
            </header>
            <button
              onClick={() => store.setOpenNoteId(n.id)}
              className="text-left"
            >
              <h4 className="font-semibold tracking-tight">{n.title}</h4>
              <p className="mt-1 leading-relaxed text-ink/75">{n.body}</p>
            </button>
          </article>
        ))}
        {journal.length === 0 ? (
          <p className="text-sm text-ink/40">no entries yet. write one above.</p>
        ) : null}
      </div>
    </section>
  );
}
