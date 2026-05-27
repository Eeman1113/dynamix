"use client";
import * as React from "react";
import { TagChip } from "./TagChip";
import { type Note as NoteData } from "@/data/notes";
import { useNotes } from "@/lib/notes-store";

export type NoteProps = {
  note?: NoteData;
  noteId?: string;
  density?: "compact" | "comfortable" | "spacious";
  showTags?: boolean;
  showBody?: boolean;
};

const padMap = { compact: "px-3 py-2.5", comfortable: "p-4", spacious: "p-6" };
const bodyClampMap = {
  compact: "line-clamp-1",
  comfortable: "line-clamp-2",
  spacious: "line-clamp-none",
};

export function Note({
  note,
  noteId,
  density = "comfortable",
  showTags = true,
  showBody = true,
}: NoteProps) {
  const store = useNotes();
  const resolved =
    note ?? (noteId ? store.notes.find((n) => n.id === noteId) : undefined);
  if (!resolved) return null;
  const isOpen = store.openNoteId === resolved.id;
  const isCompact = density === "compact";
  return (
    <div
      className={`group relative w-full rounded-lg ${
        isOpen
          ? "bg-chalk/60"
          : "hover:bg-chalk/40"
      } ${padMap[density]}`}
    >
      <button
        onClick={() => store.setOpenNoteId(resolved.id)}
        className="block w-full text-left"
      >
        <header className="flex items-baseline justify-between gap-3 pr-6">
          <h4 className={`truncate ${isCompact ? "text-[13px]" : "text-sm"} font-medium`}>
            {resolved.title || "Untitled"}
          </h4>
          {!isCompact ? (
            <span className="shrink-0 text-[10px] uppercase tracking-wider text-ink/35">
              {resolved.updatedAt}
            </span>
          ) : null}
        </header>
        {showBody && resolved.body ? (
          <p
            className={`mt-1 text-xs leading-relaxed text-ink/55 ${bodyClampMap[density]}`}
          >
            {resolved.body}
          </p>
        ) : null}
        {showTags && resolved.tags.length && !isCompact ? (
          <div className="mt-2 flex flex-wrap gap-1">
            {resolved.tags.slice(0, 4).map((t) => (
              <TagChip key={t} label={t} emphasis="muted" />
            ))}
          </div>
        ) : null}
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          store.setDetailNoteId(resolved.id);
        }}
        className="absolute right-2 top-2 hidden h-5 w-5 items-center justify-center rounded text-ink/40 hover:bg-paper hover:text-ink/80 group-hover:flex"
        aria-label="open details"
        title="open details"
      >
        ⋯
      </button>
    </div>
  );
}
