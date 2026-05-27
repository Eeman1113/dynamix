/**
 * Deterministic fallback layouts used when no OPENROUTER_API_KEY is set.
 */
import type { Layout } from "./layout-schema";

export const FAKE_LAYOUTS: Record<string, Layout> = {
  focus: {
    name: "Focus",
    intent: "Big editor up top, one task, nothing else.",
    root: {
      component: "Stack",
      props: { gap: "loose" },
      children: [
        {
          component: "Hero",
          props: { greeting: "Focus", subline: "one page, one thought", size: "large" },
        },
        {
          component: "Editor",
          props: {
            placeholder: "What are you actually trying to do?",
            feel: "loud",
            rows: 14,
            showTitle: true,
          },
        },
        {
          component: "TaskList",
          props: { title: "Just one thing", limit: 1 },
        },
      ],
    },
  },
  journal: {
    name: "Journal-first",
    intent: "Daily entries front and center, in serif.",
    root: {
      component: "Stack",
      props: { gap: "loose" },
      children: [
        {
          component: "Hero",
          props: {
            greeting: "Today",
            subline: "what happened, what mattered",
            size: "large",
          },
        },
        {
          component: "DailyJournal",
          props: { entries: 5, feel: "loud" },
        },
      ],
    },
  },
  plan: {
    name: "Plan",
    intent: "Tasks dominate; notes in a side rail.",
    root: {
      component: "Stack",
      props: { gap: "normal" },
      children: [
        {
          component: "Hero",
          props: { greeting: "Plan the day", size: "small" },
        },
        {
          component: "Grid",
          props: { cols: 3, gap: "normal" },
          children: [
            {
              component: "Card",
              props: { title: "To do" },
              children: [{ component: "TaskList", props: { title: "Open", limit: 20 } }],
            },
            {
              component: "Card",
              props: { title: "Done", tone: "paper" },
              children: [
                { component: "TaskList", props: { title: "Done", showDone: true, limit: 10, allowCreate: false } },
              ],
            },
            {
              component: "Card",
              props: { title: "Ideas" },
              children: [
                {
                  component: "NoteList",
                  props: { kind: "idea", density: "compact", limit: 8 },
                },
              ],
            },
          ],
        },
      ],
    },
  },
  browse: {
    name: "Browse",
    intent: "Search up top; everything dense.",
    root: {
      component: "Stack",
      props: { gap: "normal" },
      children: [
        { component: "SearchBar", props: { size: "large", showResults: false } },
        { component: "TagBrowser", props: { title: "Topics" } },
        {
          component: "Card",
          props: { title: "All notes", padding: "tight" },
          children: [
            {
              component: "NoteList",
              props: { density: "compact", sort: "recent" },
            },
          ],
        },
      ],
    },
  },
  graph: {
    name: "Graph",
    intent: "The map of everything; recent on the side.",
    root: {
      component: "Stack",
      props: { gap: "normal" },
      children: [
        { component: "Hero", props: { greeting: "The map", size: "small" } },
        {
          component: "Grid",
          props: { cols: 3, gap: "normal" },
          children: [
            {
              component: "Card",
              props: {},
              children: [{ component: "GraphView", props: { density: "dense" } }],
            },
            {
              component: "Card",
              props: { title: "Recent" },
              children: [
                {
                  component: "NoteList",
                  props: { density: "compact", limit: 8 },
                },
              ],
            },
          ],
        },
      ],
    },
  },
  calm: {
    name: "Calm",
    intent: "Almost nothing visible — one greeting, one note.",
    root: {
      component: "Stack",
      props: { gap: "loose", align: "center" },
      children: [
        {
          component: "Hero",
          props: { greeting: "Hello.", subline: "take your time", size: "large" },
        },
        {
          component: "Card",
          props: { padding: "loose" },
          children: [
            { component: "NoteList", props: { density: "spacious", limit: 1 } },
          ],
        },
        { component: "NewNoteButton", props: { label: "write something", variant: "ghost" } },
      ],
    },
  },
};

const MOOD_TO_KEYS: Record<string, string[]> = {
  focus: ["focus"],
  journal: ["journal"],
  plan: ["plan"],
  browse: ["browse"],
  graph: ["graph"],
  calm: ["calm"],
};

export function pickFakeLayout(intent: string): Layout {
  const i = intent.toLowerCase();
  for (const k of Object.keys(FAKE_LAYOUTS)) {
    if (i.includes(k)) return FAKE_LAYOUTS[k]!;
  }
  if (/calm|quiet|simple|minimal/.test(i)) return FAKE_LAYOUTS.calm!;
  if (/journal|diary|today|entry|entries/.test(i)) return FAKE_LAYOUTS.journal!;
  if (/task|todo|plan|kanban/.test(i)) return FAKE_LAYOUTS.plan!;
  if (/grid|browse|gallery|search|tag/.test(i)) return FAKE_LAYOUTS.browse!;
  if (/map|graph|network|links/.test(i)) return FAKE_LAYOUTS.graph!;
  return FAKE_LAYOUTS.focus!;
}

export function pickFakeVariations(mood: string): Layout[] {
  const keys = MOOD_TO_KEYS[mood] ?? Object.keys(FAKE_LAYOUTS).slice(0, 3);
  const matched = FAKE_LAYOUTS[keys[0]!]!;
  const others = Object.entries(FAKE_LAYOUTS)
    .filter(([k]) => k !== keys[0])
    .slice(0, 2)
    .map(([, v]) => v);
  return [matched, ...others];
}
