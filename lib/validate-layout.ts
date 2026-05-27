import type { Layout, LayoutNode } from "./layout-schema";
import { MANIFEST } from "@/primitives/manifest";

const KNOWN = new Set(MANIFEST.map((p) => p.name));
const ACCEPTS_CHILDREN = new Set(
  MANIFEST.filter((p) => p.acceptsChildren).map((p) => p.name),
);

function validateNode(node: unknown, path: string): asserts node is LayoutNode {
  if (!node || typeof node !== "object") {
    throw new Error(`${path}: expected object`);
  }
  const n = node as Record<string, unknown>;
  if (typeof n.component !== "string") {
    throw new Error(`${path}: missing string "component"`);
  }
  if (!KNOWN.has(n.component)) {
    throw new Error(`${path}: unknown component "${n.component}"`);
  }
  if (n.props != null && (typeof n.props !== "object" || Array.isArray(n.props))) {
    throw new Error(`${path}: "props" must be an object`);
  }
  if (n.children != null) {
    if (!Array.isArray(n.children)) {
      throw new Error(`${path}: "children" must be an array`);
    }
    if (!ACCEPTS_CHILDREN.has(n.component) && n.children.length > 0) {
      throw new Error(
        `${path}: component "${n.component}" does not accept children`,
      );
    }
    n.children.forEach((c, i) => validateNode(c, `${path}.children[${i}]`));
  }
}

export function validateLayout(raw: unknown): Layout {
  if (!raw || typeof raw !== "object") {
    throw new Error("layout must be an object");
  }
  const r = raw as Record<string, unknown>;
  if (typeof r.name !== "string") throw new Error("layout.name must be a string");
  if (typeof r.intent !== "string") throw new Error("layout.intent must be a string");
  validateNode(r.root, "root");
  return raw as Layout;
}

/** Pull the first JSON object or array out of a possibly-chatty model response. */
export function extractJSON(text: string): unknown {
  const trimmed = text.trim();
  // Try direct parse first.
  try {
    return JSON.parse(trimmed);
  } catch {
    /* fall through */
  }
  // Find the first { or [ and the matching last } or ].
  const firstObj = trimmed.indexOf("{");
  const firstArr = trimmed.indexOf("[");
  const start =
    firstObj === -1
      ? firstArr
      : firstArr === -1
        ? firstObj
        : Math.min(firstObj, firstArr);
  if (start === -1) throw new Error("no JSON found in response");
  const open = trimmed[start];
  const close = open === "{" ? "}" : "]";
  const end = trimmed.lastIndexOf(close);
  if (end === -1 || end < start) throw new Error("unbalanced JSON in response");
  return JSON.parse(trimmed.slice(start, end + 1));
}
