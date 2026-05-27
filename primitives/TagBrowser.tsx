"use client";
import * as React from "react";
import { useNotes } from "@/lib/notes-store";
import { useSearch } from "@/lib/search-context";

export type TagBrowserProps = {
  title?: string;
  limit?: number;
};

export function TagBrowser({ title = "Tags", limit }: TagBrowserProps) {
  const { notes } = useNotes();
  const { setQuery } = useSearch();
  const counts = new Map<string, number>();
  for (const n of notes)
    for (const t of n.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  const entries = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit ?? 999);

  return (
    <section>
      <h3 className="px-2 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
        {title}
      </h3>
      {entries.length === 0 ? (
        <p className="px-2 text-xs text-ink/40">no tags yet.</p>
      ) : (
        <div className="flex flex-wrap gap-1 px-1">
          {entries.map(([t, c]) => (
            <button
              key={t}
              onClick={() => setQuery(t)}
              className="group rounded-md px-2 py-1 text-[11px] text-ink/65 hover:bg-chalk/60 hover:text-ink"
              title={`search for "${t}"`}
            >
              <span>#{t}</span>{" "}
              <span className="text-ink/35 group-hover:text-ink/55">{c}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
