"use client";
import * as React from "react";
import { useNotes } from "@/lib/notes-store";

export type TaskListProps = {
  title?: string;
  showDone?: boolean;
  limit?: number;
  allowCreate?: boolean;
};

export function TaskList({
  title = "Tasks",
  showDone = false,
  limit,
  allowCreate = true,
}: TaskListProps) {
  const store = useNotes();
  const tasks = store.notes.filter((n) => n.kind === "task");
  const filtered = (showDone ? tasks : tasks.filter((t) => !t.done))
    .sort((a, b) => Number(!!a.done) - Number(!!b.done))
    .slice(0, limit ?? 999);

  const [draft, setDraft] = React.useState("");

  function add() {
    const t = draft.trim();
    if (!t) return;
    store.createNote({ title: t, body: "", kind: "task", done: false });
    setDraft("");
  }

  return (
    <section className="rounded-2xl border border-chalk bg-paper p-6 shadow-soft">
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">
        {title}
      </h3>
      {allowCreate && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
          className="mb-3 flex gap-2"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="+ new task"
            className="flex-1 rounded-full border border-chalk bg-bg px-3 py-1.5 text-sm outline-none placeholder:text-ink/35 focus:border-ink/40"
          />
          <button
            type="submit"
            className="rounded-full bg-ink px-3 py-1.5 text-xs text-paper hover:bg-ink/90 disabled:opacity-30"
            disabled={!draft.trim()}
          >
            add
          </button>
        </form>
      )}
      <ul className="space-y-1.5">
        {filtered.length === 0 ? (
          <li className="text-sm text-ink/40">no tasks. add one above.</li>
        ) : null}
        {filtered.map((t) => (
          <li
            key={t.id}
            className="group flex items-start gap-3 rounded-md px-2 py-1.5 hover:bg-chalk/40"
          >
            <input
              type="checkbox"
              checked={!!t.done}
              onChange={() => store.toggleDone(t.id)}
              className="mt-[3px] h-4 w-4 cursor-pointer accent-accent"
            />
            <button
              onClick={() => store.setOpenNoteId(t.id)}
              className="min-w-0 flex-1 text-left"
            >
              <div
                className={`text-[13px] ${t.done ? "line-through text-ink/35" : "text-ink"}`}
              >
                {t.title}
              </div>
              {t.body ? (
                <div className="line-clamp-1 text-[11px] text-ink/45">
                  {t.body}
                </div>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
