"use client";
import * as React from "react";
import {
  backlinksFor,
  resolveNoteRef,
  useNotes,
} from "@/lib/notes-store";

export type OpenNoteProps = {
  showTitle?: boolean;
  showTags?: boolean;
  showBacklinks?: boolean;
  showPreview?: boolean;
  autoSelect?: boolean;
};

export function OpenNote({
  showTitle = true,
  showTags = true,
  showBacklinks = true,
  showPreview = true,
  autoSelect = true,
}: OpenNoteProps) {
  const store = useNotes();
  const [tagDraft, setTagDraft] = React.useState("");

  React.useEffect(() => {
    if (!autoSelect) return;
    if (store.openNoteId) return;
    if (!store.ready || store.notes.length === 0) return;
    const mostRecent = [...store.notes].sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    )[0];
    if (mostRecent) store.setOpenNoteId(mostRecent.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.ready, store.openNoteId, store.notes.length, autoSelect]);

  const note = store.openNoteId
    ? store.notes.find((n) => n.id === store.openNoteId)
    : null;

  if (!note) {
    return (
      <div className="flex h-full min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <div className="font-serif text-3xl tracking-tight2 text-ink/30">
          select a note,
          <br />
          or write a new one.
        </div>
        <button
          onClick={() => {
            const n = store.createNote({ title: "Untitled", body: "" });
            store.setOpenNoteId(n.id);
          }}
          className="mt-6 rounded-full bg-ink px-5 py-2 text-sm text-paper hover:bg-ink/90"
        >
          + new note
        </button>
      </div>
    );
  }

  return (
    <article className="mx-auto w-full max-w-2xl">
      {showTitle && (
        <input
          value={note.title}
          onChange={(e) => store.updateNote(note.id, { title: e.target.value })}
          placeholder="Untitled"
          className="w-full bg-transparent font-serif text-[44px] leading-[1.05] tracking-tight2 outline-none placeholder:text-ink/20"
        />
      )}
      <div className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-wider text-ink/35">
        <span>{note.kind}</span>
        <span className="h-1 w-1 rounded-full bg-ink/20" />
        <span>updated {note.updatedAt}</span>
      </div>

      <textarea
        value={note.body}
        onChange={(e) => store.updateNote(note.id, { body: e.target.value })}
        placeholder="Write… use [[Note Title]] to link."
        rows={Math.max(16, note.body.split("\n").length + 4)}
        className="mt-8 w-full resize-none bg-transparent text-[17px] leading-[1.7] outline-none placeholder:text-ink/25"
      />

      {showPreview && note.body.includes("[[") ? (
        <div className="mt-2 rounded-xl border border-dashed border-chalk bg-bg/60 p-4 text-[15px] leading-relaxed">
          <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-ink/40">
            linked preview
          </div>
          <LinkifiedBody body={note.body} />
        </div>
      ) : null}

      {showTags && (
        <div className="mt-8">
          <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-ink/40">
            tags
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {note.tags.map((t) => (
              <button
                key={t}
                onClick={() => store.removeTag(note.id, t)}
                className="rounded-full bg-chalk px-2.5 py-0.5 text-xs text-ink/80 hover:bg-accent hover:text-paper"
                title="remove"
              >
                #{t} <span className="ml-0.5 opacity-50 group-hover:opacity-100">✕</span>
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
                className="w-28 rounded-full border border-chalk bg-paper px-2.5 py-0.5 text-xs outline-none placeholder:text-ink/35 focus:border-ink/40"
              />
            </form>
          </div>
        </div>
      )}

      {showBacklinks ? <Backlinks noteId={note.id} /> : null}

      {note.kind === "task" ? (
        <button
          onClick={() => store.toggleDone(note.id)}
          className="mt-8 rounded-full border border-chalk bg-paper px-3 py-1 text-xs text-ink/80 hover:border-ink/40"
        >
          {note.done ? "mark open" : "mark done"}
        </button>
      ) : null}

      <div className="mt-12 flex items-center gap-3 border-t border-chalk pt-4 text-[11px] text-ink/40">
        <button
          onClick={() => store.setDetailNoteId(note.id)}
          className="hover:text-ink/80"
        >
          open details
        </button>
        <span>·</span>
        <button
          onClick={() => {
            if (confirm("Delete this note?")) {
              store.deleteNote(note.id);
              store.setOpenNoteId(null);
            }
          }}
          className="hover:text-accent"
        >
          delete
        </button>
      </div>
    </article>
  );
}

function Backlinks({ noteId }: { noteId: string }) {
  const store = useNotes();
  const backs = backlinksFor(noteId, store.notes);
  if (backs.length === 0) return null;
  return (
    <div className="mt-10 rounded-xl border border-chalk bg-bg/50 p-4">
      <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-ink/40">
        linked from
      </div>
      <ul className="space-y-1 text-sm">
        {backs.map((b) => (
          <li key={b.id}>
            <button
              onClick={() => store.setOpenNoteId(b.id)}
              className="text-ink/75 hover:text-ink hover:underline"
            >
              ↳ {b.title}
            </button>
          </li>
        ))}
      </ul>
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
          onClick={() => store.setOpenNoteId(target.id)}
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
