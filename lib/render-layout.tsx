import * as React from "react";
import * as P from "@/primitives";
import type { Layout, LayoutNode } from "./layout-schema";

const REGISTRY: Record<string, React.ComponentType<any>> = {
  Stack: P.Stack,
  Grid: P.Grid,
  Card: P.Card,
  TagChip: P.TagChip,
  Note: P.Note,
  NoteList: P.NoteList,
  Editor: P.Editor,
  SearchBar: P.SearchBar,
  BacklinkPanel: P.BacklinkPanel,
  DailyJournal: P.DailyJournal,
  TaskList: P.TaskList,
  GraphView: P.GraphView,
  Hero: P.Hero,
  NewNoteButton: P.NewNoteButton,
  TagBrowser: P.TagBrowser,
  Split: P.Split,
  OpenNote: P.OpenNote,
};

function renderNode(node: LayoutNode, key: string): React.ReactNode {
  const Component = REGISTRY[node.component];
  if (!Component) {
    return (
      <div
        key={key}
        className="rounded-lg border border-dashed border-accent/40 bg-accent/5 p-3 text-xs text-accent"
      >
        unknown component: <code>{node.component}</code>
      </div>
    );
  }
  const children = node.children?.map((c, i) => renderNode(c, `${key}.${i}`));
  return (
    <Component key={key} {...(node.props ?? {})}>
      {children}
    </Component>
  );
}

export function RenderLayout({ layout }: { layout: Layout }) {
  return <>{renderNode(layout.root, "root")}</>;
}
