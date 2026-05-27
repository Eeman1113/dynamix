"use client";
import type { Layout } from "@/lib/layout-schema";

const OFFLINE_ONLY = process.env.NEXT_PUBLIC_OFFLINE_ONLY === "1";

async function offlineSingle(args: { intent: string }): Promise<{
  source: string;
  layout: Layout;
}> {
  const { pickFakeLayout } = await import("@/lib/fake-agent");
  return { source: "offline", layout: pickFakeLayout(args.intent) };
}

async function offlineVariations(args: { mood: string }): Promise<{
  source: string;
  variations: Layout[];
}> {
  const { pickFakeVariations } = await import("@/lib/fake-agent");
  return { source: "offline", variations: pickFakeVariations(args.mood) };
}

export async function requestSingleLayout(args: {
  intent: string;
  currentLayout: Layout;
}): Promise<{ source: string; layout: Layout; error?: string }> {
  if (OFFLINE_ONLY) return offlineSingle({ intent: args.intent });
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
  if (OFFLINE_ONLY) return offlineVariations({ mood: args.mood });
  const res = await fetch("/api/agent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mode: "variations", ...args }),
  });
  return res.json();
}
