import { manifestAsPromptText } from "@/primitives/manifest";
import { DEFAULT_LAYOUT } from "./default-layout";
import type { Layout } from "./layout-schema";

const SCHEMA_DOC = `
A layout is JSON:

{
  "name": "<short label>",
  "intent": "<one sentence about what this layout is for>",
  "root": <Node>
}

A Node is:

{
  "component": "<one of the primitives listed below>",
  "props": { ... } (optional),
  "children": [ <Node>, ... ] (optional, only for components that accept children)
}

Rules:
- Use ONLY the components listed in the manifest. Never invent new ones.
- Use ONLY the prop values listed (string unions are exhaustive).
- Layout containers that accept children: Stack, Grid, Card. Everything else is a leaf.
- Aim for one Hero at most, near the top.
- Match the user's intent boldly — prefer dramatic reshapes over timid tweaks.
- Output ONE JSON object. No markdown, no commentary, no code fences.
`.trim();

export function buildAgentSystemPrompt(): string {
  return [
    "You are the layout agent for a second-brain notes app called dynamix.",
    "The user (or their mood tap) describes how they want their interface to feel or work.",
    "You respond with a JSON layout tree that the app will render at runtime.",
    "",
    "PRIMITIVE MANIFEST:",
    manifestAsPromptText(),
    "",
    "LAYOUT SCHEMA:",
    SCHEMA_DOC,
  ].join("\n");
}

export function buildSingleLayoutUserPrompt(args: {
  intent: string;
  currentLayout: Layout;
}): string {
  return [
    `The user wants: ${args.intent}`,
    "",
    "Current layout (for context — feel free to reshape dramatically):",
    JSON.stringify(args.currentLayout, null, 2),
    "",
    "Return ONE JSON layout object.",
  ].join("\n");
}

export function buildVariationsUserPrompt(args: {
  mood: string;
  currentLayout?: Layout;
}): string {
  return [
    `The user tapped the "${args.mood}" mood. Generate THREE distinct layout variations that each interpret that mood in a different way.`,
    "",
    "The three should feel meaningfully different — not three tweaks of the same idea.",
    "For example, for 'focus': one could be a single huge editor, another a single task with a timer-feel hero, another a calm minimal note view.",
    "",
    args.currentLayout
      ? `Current layout (just for reference; feel free to ignore):\n${JSON.stringify(args.currentLayout, null, 2)}`
      : "",
    "",
    "Return a JSON array of exactly 3 layout objects (no wrapper, no commentary).",
  ].join("\n");
}

export { DEFAULT_LAYOUT };
