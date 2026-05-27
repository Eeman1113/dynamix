"use client";
import * as React from "react";
import { NOTES as SEED_NOTES, type Note } from "@/data/notes";

const STORAGE_KEY = "dynamix:notes:v1";

type State = { notes: Note[] };
type Action =
  | { type: "hydrate"; notes: Note[] }
  | { type: "create"; note: Note }
  | { type: "update"; id: string; patch: Partial<Note> }
  | { type: "delete"; id: string }
  | { type: "addTag"; id: string; tag: string }
  | { type: "removeTag"; id: string; tag: string }
  | { type: "toggleDone"; id: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { notes: action.notes };
    case "create":
      return { notes: [action.note, ...state.notes] };
    case "update":
      return {
        notes: state.notes.map((n) =>
          n.id === action.id
            ? { ...n, ...action.patch, updatedAt: today() }
            : n,
        ),
      };
    case "delete":
      return { notes: state.notes.filter((n) => n.id !== action.id) };
    case "addTag":
      return {
        notes: state.notes.map((n) =>
          n.id === action.id && !n.tags.includes(action.tag)
            ? { ...n, tags: [...n.tags, action.tag], updatedAt: today() }
            : n,
        ),
      };
    case "removeTag":
      return {
        notes: state.notes.map((n) =>
          n.id === action.id
            ? { ...n, tags: n.tags.filter((t) => t !== action.tag), updatedAt: today() }
            : n,
        ),
      };
    case "toggleDone":
      return {
        notes: state.notes.map((n) =>
          n.id === action.id
            ? { ...n, done: !n.done, updatedAt: today() }
            : n,
        ),
      };
  }
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function makeId(): string {
  return "n_" + Math.random().toString(36).slice(2, 10);
}

type Ctx = {
  notes: Note[];
  ready: boolean;
  createNote: (partial?: Partial<Note>) => Note;
  updateNote: (id: string, patch: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  addTag: (id: string, tag: string) => void;
  removeTag: (id: string, tag: string) => void;
  toggleDone: (id: string) => void;
  resetSeed: () => void;
  openNoteId: string | null;
  setOpenNoteId: (id: string | null) => void;
  /** Separate channel for the "show me the slide-over detail" modal. */
  detailNoteId: string | null;
  setDetailNoteId: (id: string | null) => void;
};

const NotesContext = React.createContext<Ctx | null>(null);

export function NotesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, { notes: [] });
  const [ready, setReady] = React.useState(false);
  const [openNoteId, setOpenNoteId] = React.useState<string | null>(null);
  const [detailNoteId, setDetailNoteId] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Note[];
        dispatch({ type: "hydrate", notes: parsed });
      } else {
        dispatch({ type: "hydrate", notes: SEED_NOTES });
      }
    } catch {
      dispatch({ type: "hydrate", notes: SEED_NOTES });
    }
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.notes));
    } catch {
      /* quota — ignore */
    }
  }, [state.notes, ready]);

  const api = React.useMemo<Ctx>(
    () => ({
      notes: state.notes,
      ready,
      openNoteId,
      setOpenNoteId,
      detailNoteId,
      setDetailNoteId,
      createNote: (partial) => {
        const note: Note = {
          id: makeId(),
          title: partial?.title ?? "Untitled",
          body: partial?.body ?? "",
          tags: partial?.tags ?? [],
          links: partial?.links ?? [],
          createdAt: today(),
          updatedAt: today(),
          kind: partial?.kind ?? "note",
          done: partial?.done,
        };
        dispatch({ type: "create", note });
        return note;
      },
      updateNote: (id, patch) => dispatch({ type: "update", id, patch }),
      deleteNote: (id) => dispatch({ type: "delete", id }),
      addTag: (id, tag) =>
        dispatch({ type: "addTag", id, tag: tag.trim().replace(/^#/, "") }),
      removeTag: (id, tag) => dispatch({ type: "removeTag", id, tag }),
      toggleDone: (id) => dispatch({ type: "toggleDone", id }),
      resetSeed: () => {
        window.localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: "hydrate", notes: SEED_NOTES });
      },
    }),
    [state.notes, ready, openNoteId, detailNoteId],
  );

  return <NotesContext.Provider value={api}>{children}</NotesContext.Provider>;
}

export function useNotes(): Ctx {
  const ctx = React.useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used inside NotesProvider");
  return ctx;
}

/** Resolve a [[Title]] string back to a note id, case-insensitive, prefix match. */
export function resolveNoteRef(title: string, notes: Note[]): Note | null {
  const t = title.trim().toLowerCase();
  return (
    notes.find((n) => n.title.toLowerCase() === t) ??
    notes.find((n) => n.title.toLowerCase().startsWith(t)) ??
    null
  );
}

/** Extract [[Title]] mentions from a body. */
export function extractMentions(body: string): string[] {
  const out: string[] = [];
  const re = /\[\[([^\]]+)\]\]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) out.push(m[1]!.trim());
  return out;
}

/** Backlinks computed live from bodies (not from a stored field). */
export function backlinksFor(noteId: string, notes: Note[]): Note[] {
  const target = notes.find((n) => n.id === noteId);
  if (!target) return [];
  const titleLc = target.title.toLowerCase();
  return notes.filter((n) => {
    if (n.id === noteId) return false;
    return extractMentions(n.body).some((m) => {
      const lc = m.toLowerCase();
      return (
        lc === titleLc ||
        target.title.toLowerCase().startsWith(lc) ||
        lc.startsWith(titleLc)
      );
    });
  });
}
