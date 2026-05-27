"use client";
import * as React from "react";
import {
  backlinksFor,
  extractMentions,
  resolveNoteRef,
  useNotes,
} from "@/lib/notes-store";
import { TagChip } from "./TagChip";

/**
 * Modal-style detail panel for the currently-open note (store.openNoteId).
 * Lets you edit title, body, add/remove tags, mark task done, delete.
 * Supports [[Title]] mentions: linkified body view + jump.
 */
export function NoteDetail() {
  const store = useNotes();
  const note =
    store.detailNoteId != null
      ? store.notes.find((n) => n.id === store.detailNoteId)
      : null;
  const [tagDraft, setTagDraft] = React.useState("");
  if (!note) return null;
  const backs = backlinksFor(note.id, store.notes);

  return (
    <div
      className="fixed inset-0 z-40 flex items-stretch justify-end bg-ink/30"
      onClick={() => store.setDetailNoteId(null)}
    >
      <div
        className="h-full w-full max-w-2xl overflow-y-auto bg-paper p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs uppercase tracking-wide text-ink/50">
            {note.kind}
          </div>
          <div className="flex gap-2">
            {note.kind === "task" ? (
              <button
                onClick={() => store.toggleDone(note.id)}
                className="rounded-full border border-chalk px-3 py-1 text-xs hover:border-ink/40"
              >
                {note.done ? "mark open" : "mark done"}
              </button>
            ) : null}
            <button
              onClick={() => {
                if (confirm("Delete this note?")) {
                  store.deleteNote(note.id);
                  store.setDetailNoteId(null);
                }
              }}
              className="rounded-full border border-accent/40 px-3 py-1 text-xs text-accent hover:bg-accent hover:text-white"
            >
              delete
            </button>
            <button
              onClick={() => store.setDetailNoteId(null)}
              className="rounded-full bg-ink px-3 py-1 text-xs text-paper"
            >
              close
            </button>
          </div>
        </div>

        <input
          value={note.title}
          onChange={(e) => store.updateNote(note.id, { title: e.target.value })}
          className="mt-4 w-full bg-transparent text-3xl font-serif outline-none"
        />

        <textarea
          value={note.body}
          onChange={(e) => store.updateNote(note.id, { body: e.target.value })}
          rows={Math.max(8, note.body.split("\n").length + 2)}
          placeholder="Write… use [[Note Title]] to link."
          className="mt-4 w-full resize-none rounded-xl border border-chalk bg-white p-4 text-base outline-none focus:border-ink/30"
        />

        {/* Linkified preview */}
        {note.body.includes("[[") ? (
          <div className="mt-4 rounded-xl border border-dashed border-chalk bg-paper p-4 text-sm leading-relaxed">
            <div className="mb-2 text-xs uppercase tracking-wide text-ink/40">
              preview
            </div>
            <LinkifiedBody body={note.body} />
          </div>
        ) : null}

        <div className="mt-5">
          <div className="mb-2 text-xs uppercase tracking-wide text-ink/50">tags</div>
          <div className="flex flex-wrap items-center gap-1.5">
            {note.tags.map((t) => (
              <button
                key={t}
                onClick={() => store.removeTag(note.id, t)}
                className="rounded-full bg-chalk px-2.5 py-0.5 text-xs hover:bg-accent hover:text-white"
                title="remove"
              >
                #{t} ✕
              </button>
            ))}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (tagDraft.trim()) {
                  store.addTag(note.id, tagDraft);
                  setTagDraft("");
                }
              }}
              className="flex"
            >
              <input
                value={tagDraft}
                onChange={(e) => setTagDraft(e.target.value)}
                placeholder="+ tag"
                className="w-24 rounded-full border border-chalk bg-white px-2.5 py-0.5 text-xs outline-none focus:border-ink/30"
              />
            </form>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 text-xs uppercase tracking-wide text-ink/50">
            backlinks
          </div>
          {backs.length === 0 ? (
            <div className="text-sm text-ink/50">No backlinks.</div>
          ) : (
            <ul className="space-y-1 text-sm">
              {backs.map((b) => (
                <li key={b.id}>
                  <button
                    onClick={() => store.setDetailNoteId(b.id)}
                    className="hover:underline"
                  >
                    ↳ {b.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 text-xs text-ink/40">
          created {note.createdAt} · updated {note.updatedAt} · {note.id}
        </div>
      </div>
    </div>
  );
}

function LinkifiedBody({ body }: { body: string }) {
  const store = useNotes();
  const parts: React.ReactNode[] = [];
  const re = /\[\[([^\]]+)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(body))) {
    if (m.index > last) parts.push(body.slice(last, m.index));
    const title = m[1]!.trim();
    const target = resolveNoteRef(title, store.notes);
    parts.push(
      target ? (
        <button
          key={key++}
          onClick={() => store.setDetailNoteId(target.id)}
          className="underline decoration-accent decoration-2 underline-offset-2 hover:text-accent"
        >
          {title}
        </button>
      ) : (
        <span
          key={key++}
          className="text-ink/40 underline decoration-dotted decoration-ink/30"
          title="no matching note"
        >
          {title}
        </span>
      ),
    );
    last = re.lastIndex;
  }
  if (last < body.length) parts.push(body.slice(last));
  return <>{parts}</>;
}
