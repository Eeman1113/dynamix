"use client";
import * as React from "react";
import { Note } from "./Note";
import { type Note as NoteData } from "@/data/notes";
import { useNotes } from "@/lib/notes-store";

export type NoteListProps = {
  tag?: string;
  kind?: NoteData["kind"];
  density?: "compact" | "comfortable" | "spacious";
  limit?: number;
  sort?: "recent" | "alpha";
  query?: string;
};

export function NoteList({
  tag,
  kind,
  density = "comfortable",
  limit,
  sort = "recent",
  query,
}: NoteListProps) {
  const { notes } = useNotes();
  let source: NoteData[] = notes;
  if (tag) source = source.filter((n) => n.tags.includes(tag));
  if (kind) source = source.filter((n) => n.kind === kind);
  if (query) {
    const q = query.toLowerCase();
    source = source.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }
  source =
    sort === "alpha"
      ? [...source].sort((a, b) => a.title.localeCompare(b.title))
      : [...source].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  if (limit) source = source.slice(0, limit);

  if (!source.length) {
    return (
      <p className="px-2 py-4 text-xs text-ink/40">
        no notes here yet.
      </p>
    );
  }
  const gap = density === "compact" ? "gap-0.5" : "gap-1.5";
  return (
    <div className={`flex flex-col ${gap}`}>
      {source.map((n) => (
        <Note key={n.id} note={n} density={density} />
      ))}
    </div>
  );
}
