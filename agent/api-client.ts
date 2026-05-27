"use client";
import type { Layout } from "@/lib/layout-schema";

export async function requestSingleLayout(args: {
  intent: string;
  currentLayout: Layout;
}): Promise<{ source: string; layout: Layout; error?: string }> {
  const res = await fetch("/api/agent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mode: "single", ...args }),
  });
  return res.json();
}

export async function requestVariations(args: {
  mood: string;
  currentLayout?: Layout;
}): Promise<{ source: string; variations: Layout[]; error?: string }> {
  const res = await fetch("/api/agent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mode: "variations", ...args }),
  });
  return res.json();
}
