"use client";
import * as React from "react";
import { useNotes } from "@/lib/notes-store";

export type EditorProps = {
  /** When provided, writes go to this note. Otherwise creates one on first save. */
  noteId?: string;
  placeholder?: string;
  rows?: number;
  feel?: "quiet" | "normal" | "loud";
  /** Show the note title field as well. Defaults true. */
  showTitle?: boolean;
};

const feelMap = {
  quiet: "text-sm font-sans",
  normal: "text-base font-sans",
  loud: "text-xl font-serif",
};

export function Editor({
  noteId,
  placeholder = "Start writing…",
  rows = 6,
  feel = "normal",
  showTitle = true,
}: EditorProps) {
  const store = useNotes();
  const note = noteId ? store.notes.find((n) => n.id === noteId) : null;
  const [draftTitle, setDraftTitle] = React.useState("");
  const [draftBody, setDraftBody] = React.useState("");

  function commit(body: string, title?: string) {
    if (note) {
      store.updateNote(note.id, {
        body,
        ...(title !== undefined ? { title } : {}),
      });
    } else if (body.trim().length > 0) {
      store.createNote({
        title: title?.trim() || (body.split("\n")[0] ?? "Untitled").slice(0, 64),
        body,
      });
      setDraftBody("");
      setDraftTitle("");
    }
  }

  const titleValue = note ? note.title : draftTitle;
  const bodyValue = note ? note.body : draftBody;

  return (
    <div className="space-y-2">
      {showTitle ? (
        <input
          value={titleValue}
          onChange={(e) => {
            if (note) store.updateNote(note.id, { title: e.target.value });
            else setDraftTitle(e.target.value);
          }}
          placeholder="Title"
          className={`w-full rounded-xl border border-chalk bg-white px-4 py-2 outline-none focus:border-ink/30 ${feelMap[feel]}`}
        />
      ) : null}
      <textarea
        className={`w-full resize-none rounded-xl border border-chalk bg-white p-4 outline-none focus:border-ink/30 ${feelMap[feel]}`}
        placeholder={placeholder}
        rows={rows}
        value={bodyValue}
        onChange={(e) => {
          if (note) store.updateNote(note.id, { body: e.target.value });
          else setDraftBody(e.target.value);
        }}
        onBlur={(e) => {
          if (!note) commit(e.target.value);
        }}
      />
      {!note && draftBody.trim().length > 0 ? (
        <button
          onClick={() => commit(draftBody, draftTitle)}
          className="rounded-full bg-ink px-4 py-1.5 text-sm text-paper"
        >
          save as new note
        </button>
      ) : null}
    </div>
  );
}
