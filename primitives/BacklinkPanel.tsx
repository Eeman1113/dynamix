"use client";
import * as React from "react";
import { backlinksFor, useNotes } from "@/lib/notes-store";

export type BacklinkPanelProps = {
  noteId: string;
  title?: string;
};

export function BacklinkPanel({ noteId, title = "Backlinks" }: BacklinkPanelProps) {
  const store = useNotes();
  const note = store.notes.find((n) => n.id === noteId);
  if (!note) return null;
  const backs = backlinksFor(noteId, store.notes);
  return (
    <aside className="rounded-xl border border-chalk bg-paper p-4">
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/50">
        {title} for "{note.title}"
      </h4>
      {backs.length === 0 ? (
        <p className="text-sm text-ink/50">No backlinks.</p>
      ) : (
        <ul className="space-y-1 text-sm">
          {backs.map((b) => (
            <li key={b.id}>
              <button
                className="truncate text-left hover:underline"
                onClick={() => store.setOpenNoteId(b.id)}
              >
                ↳ {b.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
