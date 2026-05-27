import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_MODEL, getOpenRouterClient } from "@/lib/openrouter";
import {
  buildAgentSystemPrompt,
  buildSingleLayoutUserPrompt,
  buildVariationsUserPrompt,
} from "@/lib/agent-prompt";
import { extractJSON, validateLayout } from "@/lib/validate-layout";
import { pickFakeLayout, pickFakeVariations } from "@/lib/fake-agent";
import type { Layout } from "@/lib/layout-schema";

export const runtime = "nodejs";

type Mode = "single" | "variations";

type ReqBody = {
  mode: Mode;
  intent?: string;
  mood?: string;
  currentLayout?: Layout;
};

export async function POST(req: NextRequest) {
  let body: ReqBody;
  try {
    body = (await req.json()) as ReqBody;
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  const client = getOpenRouterClient();

  // No key → deterministic offline path (hand-written layout set).
  if (!client) {
    if (body.mode === "variations") {
      const variations = pickFakeVariations(body.mood ?? "focus");
      return NextResponse.json({ source: "offline", variations });
    }
    const layout = pickFakeLayout(body.intent ?? body.mood ?? "");
    return NextResponse.json({ source: "offline", layout });
  }

  const system = buildAgentSystemPrompt();

  try {
    if (body.mode === "variations") {
      const user = buildVariationsUserPrompt({
        mood: body.mood ?? "focus",
        currentLayout: body.currentLayout,
      });
      const resp = await client.chat.completions.create({
        model: DEFAULT_MODEL,
        temperature: 0.9,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      });
      const text = resp.choices[0]?.message?.content ?? "";
      const parsed = extractJSON(text);
      if (!Array.isArray(parsed)) {
        throw new Error("variations response was not a JSON array");
      }
      const variations = parsed.slice(0, 3).map((v) => validateLayout(v));
      return NextResponse.json({ source: "live", variations });
    }

    const user = buildSingleLayoutUserPrompt({
      intent: body.intent ?? "",
      currentLayout: body.currentLayout ?? pickFakeLayout(""),
    });
    const resp = await client.chat.completions.create({
      model: DEFAULT_MODEL,
      temperature: 0.6,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    });
    const text = resp.choices[0]?.message?.content ?? "";
    const layout = validateLayout(extractJSON(text));
    return NextResponse.json({ source: "live", layout });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "unknown error";
    // Fall back to the offline layout set on any model/validation failure
    // rather than dropping the user into an error state.
    if (body.mode === "variations") {
      return NextResponse.json({
        source: "offline-fallback",
        error: message,
        variations: pickFakeVariations(body.mood ?? "focus"),
      });
    }
    return NextResponse.json({
      source: "offline-fallback",
      error: message,
      layout: pickFakeLayout(body.intent ?? body.mood ?? ""),
    });
  }
}
