export type Note = {
  id: string;
  title: string;
  body: string;
  tags: string[];
  links: string[];
  createdAt: string;
  updatedAt: string;
  kind: "note" | "journal" | "task" | "idea";
  done?: boolean;
};

export const NOTES: Note[] = [
  {
    id: "n1",
    title: "Forward-deployed users",
    body: "If the FDE pattern works because someone bends software to a customer, what changes when every user can bend their own software? The unit economics of customization collapse.",
    tags: ["thesis", "agents"],
    links: ["n2", "n7"],
    createdAt: "2026-05-12",
    updatedAt: "2026-05-20",
    kind: "idea",
  },
  {
    id: "n2",
    title: "Primitives vs products",
    body: "Software companies ship products; ecosystems ship primitives. A primitive is small, composable, and ignorant of the final shape. The agent is the composer.",
    tags: ["thesis", "design"],
    links: ["n1", "n3"],
    createdAt: "2026-05-13",
    updatedAt: "2026-05-21",
    kind: "note",
  },
  {
    id: "n3",
    title: "Manifests are an API",
    body: "If an agent is going to modify an interface, it needs a machine-readable description of what's available. Props, slots, data hooks, side-effects. Treat it like an OpenAPI spec for the UI.",
    tags: ["design", "agents"],
    links: ["n2"],
    createdAt: "2026-05-14",
    updatedAt: "2026-05-14",
    kind: "note",
  },
  {
    id: "n4",
    title: "Daily — Monday",
    body: "Spent the morning sketching three different home screens. The journal-first one felt the most honest. Need to figure out where backlinks live.",
    tags: ["daily"],
    links: ["n5"],
    createdAt: "2026-05-25",
    updatedAt: "2026-05-25",
    kind: "journal",
  },
  {
    id: "n5",
    title: "Daily — Tuesday",
    body: "Voice input experiment with my dad — works better than expected. He doesn't say 'make the sidebar narrower', he says 'too much stuff'. Both should work.",
    tags: ["daily", "research"],
    links: ["n4", "n9"],
    createdAt: "2026-05-26",
    updatedAt: "2026-05-26",
    kind: "journal",
  },
  {
    id: "n6",
    title: "Read: Bret Victor — Magic Ink",
    body: "Information software vs manipulation software. Our notes app is mostly information software pretending to be manipulation software.",
    tags: ["reading", "design"],
    links: [],
    createdAt: "2026-05-18",
    updatedAt: "2026-05-18",
    kind: "note",
  },
  {
    id: "n7",
    title: "Middleware is the hard part",
    body: "Anyone can re-skin a frontend. The interesting unlock is letting users insert a transform between the data source and the view — 'always filter out work emails on weekends'. Needs a typed plugin contract.",
    tags: ["thesis", "architecture"],
    links: ["n1"],
    createdAt: "2026-05-15",
    updatedAt: "2026-05-19",
    kind: "idea",
  },
  {
    id: "n8",
    title: "Draft talk outline",
    body: "1) The one-size-fits-all era 2) FDE as evidence customization has value 3) Agents collapse the cost 4) What ships changes 5) What can be mutated 6) The input problem",
    tags: ["talk"],
    links: ["n2", "n7"],
    createdAt: "2026-05-22",
    updatedAt: "2026-05-22",
    kind: "task",
    done: false,
  },
  {
    id: "n9",
    title: "The 12-to-80 problem",
    body: "Most agent UX assumes a literate prompter. A 12-year-old won't type 'reorganize this with the journal pinned'. An 80-year-old won't either. Picking, pointing, and showing have to be first-class.",
    tags: ["research", "accessibility"],
    links: ["n5"],
    createdAt: "2026-05-23",
    updatedAt: "2026-05-26",
    kind: "idea",
  },
  {
    id: "n10",
    title: "Buy oat milk",
    body: "",
    tags: ["errand"],
    links: [],
    createdAt: "2026-05-26",
    updatedAt: "2026-05-26",
    kind: "task",
    done: false,
  },
  {
    id: "n11",
    title: "Call electrician",
    body: "Kitchen outlet on the south wall is dead.",
    tags: ["errand", "home"],
    links: [],
    createdAt: "2026-05-24",
    updatedAt: "2026-05-24",
    kind: "task",
    done: true,
  },
  {
    id: "n12",
    title: "Why journaling sticks",
    body: "The constraint that helps me is 'one paragraph or nothing'. The friction of a blank page is the whole problem.",
    tags: ["meta", "writing"],
    links: ["n4", "n5"],
    createdAt: "2026-05-17",
    updatedAt: "2026-05-17",
    kind: "note",
  },
];

export function getNote(id: string): Note | undefined {
  return NOTES.find((n) => n.id === id);
}

export function backlinksTo(id: string): Note[] {
  return NOTES.filter((n) => n.links.includes(id));
}

export function searchNotes(query: string): Note[] {
  const q = query.trim().toLowerCase();
  if (!q) return NOTES;
  return NOTES.filter(
    (n) =>
      n.title.toLowerCase().includes(q) ||
      n.body.toLowerCase().includes(q) ||
      n.tags.some((t) => t.toLowerCase().includes(q)),
  );
}

export function notesByTag(tag: string): Note[] {
  return NOTES.filter((n) => n.tags.includes(tag));
}

export function allTags(): string[] {
  const s = new Set<string>();
  NOTES.forEach((n) => n.tags.forEach((t) => s.add(t)));
  return Array.from(s).sort();
}
