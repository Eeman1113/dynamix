import type { Layout } from "./layout-schema";

/**
 * Default home layout: thin sidebar (search, new, recent notes, tags) and a
 * large inline editor in the main pane that follows the currently-open note.
 */
export const DEFAULT_LAYOUT: Layout = {
  name: "Home",
  intent: "Sidebar with notes & tags; large inline editor in the main pane.",
  root: {
    component: "Split",
    props: { leftWidth: "280px" },
    children: [
      {
        component: "Stack",
        props: { gap: "normal" },
        children: [
          {
            component: "NewNoteButton",
            props: { label: "new page", variant: "ghost" },
          },
          {
            component: "SearchBar",
            props: { size: "small", placeholder: "Search…", showResults: false },
          },
          {
            component: "NoteList",
            props: { density: "compact", limit: 24, sort: "recent" },
          },
          {
            component: "TagBrowser",
            props: { title: "Tags", limit: 16 },
          },
        ],
      },
      {
        component: "OpenNote",
        props: {},
      },
    ],
  },
};
