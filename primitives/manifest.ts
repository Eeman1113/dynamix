/**
 * The primitive manifest is the agent's API into the UI.
 * Concrete prop values are listed, not just TypeScript types, because the
 * model picks components by reading this — not by reading source.
 */

export type PrimitiveSpec = {
  name: string;
  purpose: string;
  acceptsChildren: boolean;
  props: Record<string, string>;
  example?: string;
};

export const MANIFEST: PrimitiveSpec[] = [
  {
    name: "Stack",
    purpose: "Vertical stack of children with consistent spacing.",
    acceptsChildren: true,
    props: {
      gap: '"tight" | "normal" | "loose"',
      align: '"start" | "center" | "stretch"',
    },
    example: '<Stack gap="loose">…</Stack>',
  },
  {
    name: "Grid",
    purpose: "Responsive grid of children.",
    acceptsChildren: true,
    props: {
      cols: "1 | 2 | 3 | 4",
      gap: '"tight" | "normal" | "loose"',
    },
    example: '<Grid cols={2}>…</Grid>',
  },
  {
    name: "Card",
    purpose: "Bordered container with optional title; used to group content.",
    acceptsChildren: true,
    props: {
      title: "string (optional)",
      tone: '"paper" | "ink" | "accent"',
      padding: '"tight" | "normal" | "loose"',
    },
    example: '<Card title="Today" tone="paper">…</Card>',
  },
  {
    name: "Hero",
    purpose: "Top-of-page greeting block. Use at most once per layout.",
    acceptsChildren: false,
    props: {
      greeting: "string",
      subline: "string",
      size: '"small" | "medium" | "large"',
    },
    example: '<Hero greeting="Good morning, Sam" size="large" />',
  },
  {
    name: "SearchBar",
    purpose:
      "Full-width search input wired to a global search context; shared with NoteList query and TagBrowser. When showResults=true, renders matching notes inline beneath.",
    acceptsChildren: false,
    props: {
      placeholder: "string",
      size: '"small" | "medium" | "large"',
      showResults: "boolean (default true)",
    },
    example: '<SearchBar size="large" showResults={false} />',
  },
  {
    name: "NoteList",
    purpose:
      "List of notes from the live store. Filter via tag, kind, or query. Notes are clickable and open a detail panel.",
    acceptsChildren: false,
    props: {
      tag: 'string (optional, e.g. "thesis")',
      kind: '"note" | "journal" | "task" | "idea" (optional)',
      density: '"compact" | "comfortable" | "spacious"',
      limit: "number (optional)",
      sort: '"recent" | "alpha"',
      query: "string (optional substring match across title/body/tags)",
    },
    example: '<NoteList tag="thesis" density="compact" limit={5} />',
  },
  {
    name: "Note",
    purpose:
      "Render a single note as a clickable card. Pass noteId (preferred). Clicking opens detail.",
    acceptsChildren: false,
    props: {
      noteId: 'string (e.g. "n1")',
      density: '"compact" | "comfortable" | "spacious"',
      showTags: "boolean",
      showBody: "boolean",
    },
  },
  {
    name: "Editor",
    purpose:
      "Editor connected to the store. If noteId is provided, edits that note (autosave on change). If omitted, creates a new note on save. Supports [[Title]] mentions.",
    acceptsChildren: false,
    props: {
      noteId: "string (optional — when omitted, writes create a new note)",
      placeholder: "string",
      rows: "number",
      feel: '"quiet" | "normal" | "loud"',
      showTitle: "boolean",
    },
    example: '<Editor placeholder="What\'s on your mind?" feel="loud" rows={10} />',
  },
  {
    name: "DailyJournal",
    purpose:
      "Journal-style block with an input for today's entry and a list of recent journal notes. Creates new notes with kind='journal' and tag='daily'.",
    acceptsChildren: false,
    props: {
      title: "string",
      entries: "number",
      feel: '"quiet" | "normal" | "loud"',
    },
    example: '<DailyJournal entries={5} feel="loud" />',
  },
  {
    name: "TaskList",
    purpose:
      "Interactive checklist sourced from notes of kind 'task'. Checking persists. Includes an inline input to create new tasks (allowCreate).",
    acceptsChildren: false,
    props: {
      title: "string",
      showDone: "boolean",
      limit: "number (optional)",
      allowCreate: "boolean (default true)",
    },
    example: '<TaskList title="Today" showDone={false} />',
  },
  {
    name: "TagChip",
    purpose: "Small pill for a single tag. Use inside other components.",
    acceptsChildren: false,
    props: {
      label: "string",
      emphasis: '"muted" | "normal" | "loud"',
    },
  },
  {
    name: "TagBrowser",
    purpose:
      "Clickable cloud of all tags with counts. Tapping a tag sets the global search query.",
    acceptsChildren: false,
    props: {
      title: "string",
      limit: "number (optional)",
    },
    example: '<TagBrowser title="Topics" />',
  },
  {
    name: "BacklinkPanel",
    purpose:
      "Inbound links to a given note id, computed live from [[Title]] mentions in other notes.",
    acceptsChildren: false,
    props: {
      noteId: 'string (e.g. "n1")',
      title: "string",
    },
    example: '<BacklinkPanel noteId="n2" />',
  },
  {
    name: "GraphView",
    purpose:
      "Circular graph of all notes with edges derived from [[Title]] mentions. Nodes are clickable.",
    acceptsChildren: false,
    props: {
      title: "string",
      density: '"sparse" | "normal" | "dense"',
    },
    example: '<GraphView density="dense" />',
  },
  {
    name: "Split",
    purpose:
      "Two-pane horizontal layout (sidebar + main). First child = sidebar, second = main. Stacks vertically on small screens.",
    acceptsChildren: true,
    props: {
      leftWidth: 'string (CSS width like "280px" or "20rem"; defaults "280px")',
      divider: "boolean (default true)",
      responsive: "boolean (default true)",
    },
    example:
      '<Split leftWidth="280px"><Stack>…sidebar…</Stack><OpenNote /></Split>',
  },
  {
    name: "OpenNote",
    purpose:
      "Inline editor for the currently-open note (openNoteId in store). Auto-selects the most-recent note if none open. Includes title, body, tags, backlinks, and a [[mention]] preview.",
    acceptsChildren: false,
    props: {
      showTitle: "boolean (default true)",
      showTags: "boolean (default true)",
      showBacklinks: "boolean (default true)",
      showPreview: "boolean (default true)",
      autoSelect: "boolean (default true)",
    },
    example: "<OpenNote />",
  },
  {
    name: "NewNoteButton",
    purpose:
      "Creates a new note (or task) and opens it for editing. Use somewhere always-visible in the layout.",
    acceptsChildren: false,
    props: {
      label: "string",
      kind: '"note" | "journal" | "task" | "idea"',
      variant: '"primary" | "ghost"',
    },
    example: '<NewNoteButton label="capture" />',
  },
];

export function manifestAsPromptText(): string {
  return MANIFEST.map((p) => {
    const props = Object.entries(p.props)
      .map(([k, v]) => `    ${k}: ${v}`)
      .join("\n");
    return `- <${p.name}> — ${p.purpose}${
      p.acceptsChildren ? " (accepts children)" : ""
    }\n${props}${p.example ? `\n    example: ${p.example}` : ""}`;
  }).join("\n");
}
