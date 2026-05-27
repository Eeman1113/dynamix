"use client";
import * as React from "react";
import { extractMentions, resolveNoteRef, useNotes } from "@/lib/notes-store";

export type GraphViewProps = {
  title?: string;
  density?: "sparse" | "normal" | "dense";
};

const densityMap = { sparse: 56, normal: 38, dense: 26 };

export function GraphView({ title = "Graph", density = "normal" }: GraphViewProps) {
  const store = useNotes();
  const all = store.notes;
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - densityMap[density];
  const nodes = all.map((n, i) => {
    const angle = (i / Math.max(1, all.length)) * Math.PI * 2;
    return {
      id: n.id,
      title: n.title,
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });
  const indexById = Object.fromEntries(nodes.map((n) => [n.id, n] as const));

  const edges: Array<{ from: string; to: string }> = [];
  for (const n of all) {
    for (const mention of extractMentions(n.body)) {
      const target = resolveNoteRef(mention, all);
      if (target && target.id !== n.id) edges.push({ from: n.id, to: target.id });
    }
  }

  return (
    <section className="rounded-2xl border border-chalk bg-white p-5">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink/50">
        {title}
      </h3>
      {all.length === 0 ? (
        <p className="text-sm text-ink/50">no notes yet.</p>
      ) : (
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full">
          {edges.map((e, i) => {
            const a = indexById[e.from];
            const b = indexById[e.to];
            if (!a || !b) return null;
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#1a1a1a22"
              />
            );
          })}
          {nodes.map((n) => (
            <g
              key={n.id}
              onClick={() => store.setOpenNoteId(n.id)}
              style={{ cursor: "pointer" }}
            >
              <circle cx={n.x} cy={n.y} r={4} fill="#ff5a36" />
              <text
                x={n.x}
                y={n.y - 8}
                textAnchor="middle"
                fontSize={9}
                fill="#1a1a1a"
              >
                {n.title.length > 18 ? n.title.slice(0, 17) + "…" : n.title}
              </text>
            </g>
          ))}
        </svg>
      )}
    </section>
  );
}
