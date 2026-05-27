/**
 * A layout is a JSON tree of primitive invocations. The agent emits one of
 * these; the renderer turns it into React. Keeping the layout as data (not
 * raw JSX) is what makes runtime swapping safe and the agent's job tractable.
 */

export type LayoutNode = {
  component: string;
  props?: Record<string, unknown>;
  children?: LayoutNode[];
};

export type Layout = {
  /** Short human label — agent fills this in based on the request. */
  name: string;
  /** One-sentence description of intent (shown in history). */
  intent: string;
  root: LayoutNode;
};
