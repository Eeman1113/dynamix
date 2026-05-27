"use client";
import * as React from "react";
import { useNotes } from "@/lib/notes-store";
import type { Note } from "@/data/notes";

export type NewNoteButtonProps = {
  label?: string;
  kind?: Note["kind"];
  variant?: "primary" | "ghost";
};

const variantMap = {
  primary: "bg-ink text-paper hover:bg-ink/90",
  ghost:
    "border border-chalk bg-paper text-ink/80 hover:border-ink/40 hover:text-ink",
};

export function NewNoteButton({
  label = "new page",
  kind = "note",
  variant = "ghost",
}: NewNoteButtonProps) {
  const store = useNotes();
  return (
    <button
      onClick={() => {
        const n = store.createNote({ kind, title: "Untitled", body: "" });
        store.setOpenNoteId(n.id);
      }}
      className={`inline-flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium ${variantMap[variant]}`}
    >
      <span>+ {label}</span>
    </button>
  );
}
