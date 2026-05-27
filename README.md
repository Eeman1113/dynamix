# dynamix

**Software that bends into your shape.** A working prototype and a manifesto
for *dynamic software interfaces* — software shipped as a kit of primitives
and a default layout, then bent into whatever fits the person using it.

> *Software has always been a compromise with the median user, and the median user is a fiction.*

The full argument lives in **[MANIFESTO.md](./MANIFESTO.md)**. This README
is the operating manual.

---

## The thesis, in one minute

Forty years of software shipping. Every user of a given app sees the same
interface. The exception is enterprise software, where **forward-deployed
engineers** sit next to a specific customer's analyst, learn their workflow,
and bend the software to fit — for six- and seven-figure annual fees.
Customization was a luxury good because *coordination* was expensive: the
contracts, the discovery, the deploy trains, the QBRs.

Coding agents collapse that coordination cost to roughly zero. Every user
can now have a forward-deployed engineer on call. The correct unit to ship
stops being *a finished product* and becomes *a kit of primitives + a
machine-readable manifest + a default arrangement that the user is expected
to bend*.

dynamix is a working second-brain notes app built on that bet. It works
end-to-end as a notes tool. It also lets you reshape its entire interface
with one tap or one sentence.

---

## What's in the box

### A real notes app

- **CRUD on notes** — create, edit (title + body inline), delete. State
  persisted to `localStorage` under versioned keys.
- **Tasks** with check-off that persists.
- **Daily journal** with a per-day entry input.
- **Tags** — add/remove on any note. Clickable tag cloud with counts.
- **Live search** across title, body, and tags. Shared via a global
  `SearchContext` so the same query drives multiple primitives.
- **`[[Note Title]]` linking** — type `[[Some Title]]` in a body and it
  resolves to a clickable link. Backlinks are computed live from these
  mentions (not from a stored field).
- **Graph view** — circular map of all notes with edges from `[[mentions]]`;
  nodes are clickable.
- **Note detail panel** — slide-over with full edit, tags, delete, and
  backlinks. Click any note to inline-edit; hit `⋯` to open the detail.

### A dynamic interface

- **16 primitives** in `primitives/`. A typed manifest at
  `primitives/manifest.ts` exposes them to the agent — purpose, prop
  signatures with allowed values (not just types), `acceptsChildren`,
  examples. The agent reads the manifest, not source.
- **Layouts are JSON trees** of primitive invocations, validated against
  the manifest before rendering. Unknown components render as visible
  error blocks rather than crashes.
- **Three customization inputs:**
  1. **Chat** — type "make this a journal-first home, big serif" and
     watch the whole page reshape.
  2. **Mood tap → pick one of three** — tap a single chip (Focus /
     Journal / Plan / Browse / Map / Calm). The agent returns three
     distinct full layouts as live thumbnails. Tap one to apply. The
     non-chat path designed to work across a 12-to-80+ age range.
  3. **Layout history** — every applied layout is saved; restore any
     prior shape from the agent panel.
- **OpenRouter agent** with a hand-written **offline fallback** so the
  prototype demos honestly without an API key.
- **Smooth layout transitions** — every applied layout fades in with
  a 260ms ease so customization reads as intentional motion.

---

## Run

```bash
npm install
cp .env.example .env.local   # optional — see below
npm run dev
```

Open `http://localhost:3000`. The first visit shows a one-time intro
overlay with the thesis and a CTA into the agent panel.

**Keyboard:** `⌘K` (or `Ctrl+K`) opens the agent panel. `Esc` closes it.

### What to try (~3 minutes)

1. Click **shape it ✱** in the top right.
2. Tap **Journal**. Wait. Pick one of the three variations. The page
   reshapes into a journal-first home.
3. Open the chat: *"a kanban for the day with done tasks visible"* →
   the page reshapes again.
4. In **history**, restore the original Home layout.
5. Close the panel. Click **+ new**, write a note titled `Onions`, body:
   `Connects to [[Forward-deployed users]]`. Save.
6. Open the *Forward-deployed users* note — you'll see "Onions" in the
   backlinks panel.
7. Tap a tag in the TagBrowser — it sets the global search query and
   filters NoteList live.

### With an OpenRouter key

```env
OPENROUTER_API_KEY=sk-or-...
OPENROUTER_MODEL=anthropic/claude-sonnet-4   # any OpenRouter slug
OPENROUTER_SITE_URL=http://localhost:3000
OPENROUTER_APP_NAME=dynamix
```

Any OpenRouter model works: `openai/gpt-4.1`, `anthropic/claude-sonnet-4`,
`meta-llama/llama-3.1-70b-instruct`, `google/gemini-2.5-pro`, etc.

### Without a key

It still runs end-to-end. The `/api/agent` route falls back to
`lib/fake-agent.ts`, a hand-written set of six layouts (Focus, Journal,
Plan, Browse, Map, Calm) plus a keyword router from prompts and moods. The
prototype demos cleanly offline. The agent source shows as `offline` in
the UI instead of `live`.

---

## Architecture

```
              ┌────────────────────────────────────────┐
              │   user                                  │
              │   ↓ types prompt / taps mood / picks    │
              ├────────────────────────────────────────┤
              │   AgentPanel  (slide-over)              │
              │   ChatPanel · MoodPicker · HistoryPanel │
              ├────────────────────────────────────────┤
              │   /api/agent  (Next route handler)      │
              │     ↓                                   │
              │   OpenRouter ──or──  fake-agent.ts      │
              │     ↓                                   │
              │   validate-layout.ts                    │
              │     ↓                                   │
              │   Layout JSON (validated against manifest)
              ├────────────────────────────────────────┤
              │   layout-store.ts (localStorage + history)
              │     ↓                                   │
              │   render-layout.tsx (recursive renderer)│
              │     ↓                                   │
              │   primitives/* (live store, reactive)   │
              │     ↑                                   │
              │   notes-store.tsx (CRUD, localStorage)  │
              └────────────────────────────────────────┘
```

The agent never produces JSX. It produces a JSON tree of primitive
invocations. A recursive renderer maps the JSON to React. Unknown nodes
render as visible error blocks rather than crashing.

---

## The primitive kit

| Primitive | Purpose | Container? |
|---|---|---|
| `Stack` | Vertical stack with gap. | yes |
| `Grid` | Responsive grid (1–4 cols). | yes |
| `Split` | Two-pane horizontal layout (sidebar + main). | yes |
| `Card` | Bordered group with optional title. | yes |
| `Hero` | Top-of-page greeting block. | leaf |
| `SearchBar` | Search input wired to global search context. | leaf |
| `NoteList` | Filtered list of notes from the store. | leaf |
| `Note` | A single note row, clickable to open. | leaf |
| `OpenNote` | Inline editor for the currently-open note. | leaf |
| `NoteDetail` | Slide-over detail panel (driven by `detailNoteId`). | leaf |
| `Editor` | Free-form editor (new note or pointed at `noteId`). | leaf |
| `DailyJournal` | Today-input + recent journal entries. | leaf |
| `TaskList` | Interactive checklist sourced from task-kind notes. | leaf |
| `TagChip` | Single tag pill. | leaf |
| `TagBrowser` | Tag cloud with counts; tap to filter search. | leaf |
| `GraphView` | Circular note graph with edges from `[[mentions]]`. | leaf |
| `NewNoteButton` | Creates and opens a new note. | leaf |

All primitives are reactive — they read from `useNotes()` and
`useSearch()` and re-render when state changes. The agent doesn't need
to know about state; it just composes.

---

## The manifest

`primitives/manifest.ts` is the agent's API into the UI. Each entry pins
down:

- **`purpose`** — natural-language description, written *for the agent*.
- **`props`** — exact allowed values, not just TypeScript types. A `tone`
  field is `"paper" | "ink" | "accent"`, not `string`.
- **`acceptsChildren`** — leaf or container.
- **`example`** — canonical idiomatic use.

When the agent is asked to generate a layout, it receives:

1. A system prompt with `manifestAsPromptText()` injected — the full
   manifest as formatted text.
2. The current layout JSON.
3. The user's intent (chat string or mood tag).

It returns a JSON layout tree. The validator at `lib/validate-layout.ts`
walks the tree and ensures every node references a known primitive,
respects `acceptsChildren`, and uses well-formed props. Validation
failures fall back to the offline layout set rather than crashing the
user.

This is the central architectural bet: **the manifest is the API**, and
it is written for the agent first, with humans as the secondary audience.

---

## The agent loop

```
mode: "single"                     mode: "variations"
intent: "make a kanban"            mood: "journal"
currentLayout: { ... }             currentLayout: { ... }
       │                                  │
       ▼                                  ▼
POST /api/agent ──────────────────────────┘
       │
       ▼
   has OPENROUTER_API_KEY?
       │              │
      yes             no
       │              │
       ▼              ▼
   OpenRouter      pickFake* ()
   model call      (deterministic)
       │              │
       ▼              ▼
   extractJSON +   already a Layout
   validateLayout      │
       │              ▼
       ▼          return { source: "offline", ... }
   return { source: "live", ... }
```

Failure modes:

- **JSON not extractable** from the model's response → fall back to
  `offline-fallback` source.
- **Layout fails validation** (unknown component, bad prop) → fall back
  to `offline-fallback`.
- **Layout has unknown components at render time** → those nodes render
  as visible orange error blocks; the rest of the layout renders.

This is why the manifest matters: the model cannot smuggle in arbitrary
React. The renderer ignores anything not in the registry.

---

## State

Three React contexts, all client-side:

- **`NotesProvider`** (`lib/notes-store.tsx`) — the notes store. Reducer
  + localStorage sync under key `dynamix:notes:v1`. Exposes `useNotes()`
  with full CRUD: `createNote`, `updateNote`, `deleteNote`, `addTag`,
  `removeTag`, `toggleDone`, `setOpenNoteId`, `setDetailNoteId`,
  `resetSeed`.
- **`SearchProvider`** (`lib/search-context.tsx`) — a single global
  `query` string shared between `SearchBar`, `NoteList`, `TagBrowser`.
- **`layout-store.ts`** — not a React context; reads/writes the active
  layout and a 20-entry history under `dynamix:active-layout` and
  `dynamix:layout-history`.

There is no server-side state. Reset is a button.

---

## Extending: adding a primitive

Three steps. Imagine you're adding a `Pomodoro` timer primitive.

**1. Write the component.** Make it a `"use client"` component if it has
state. Read from `useNotes()` / `useSearch()` if needed.

```tsx
// primitives/Pomodoro.tsx
"use client";
import * as React from "react";

export type PomodoroProps = {
  minutes?: number;
  feel?: "quiet" | "loud";
};

export function Pomodoro({ minutes = 25, feel = "quiet" }: PomodoroProps) {
  /* … */
}
```

**2. Add it to the manifest.** This is what the agent reads.

```ts
// primitives/manifest.ts
{
  name: "Pomodoro",
  purpose: "A focus timer. Counts down from `minutes` to zero.",
  acceptsChildren: false,
  props: {
    minutes: "number (default 25)",
    feel: '"quiet" | "loud"',
  },
  example: '<Pomodoro minutes={25} feel="loud" />',
}
```

**3. Register in the renderer.**

```ts
// lib/render-layout.tsx
const REGISTRY: Record<string, React.ComponentType<any>> = {
  /* … */
  Pomodoro: P.Pomodoro,
};
```

That's it. Export from `primitives/index.ts`, and the agent can now
compose layouts that include your timer.

## Extending: adding an offline layout

Layouts are JSON. Add one to `lib/fake-agent.ts` under `FAKE_LAYOUTS`,
then add a mood key in `MOOD_TO_KEYS` if you want a mood chip to map to
it. That's it.

---

## File map

```
app/
  page.tsx                  shell: providers, top bar, layout renderer, agent button
  Intro.tsx                 first-visit overlay (localStorage-gated)
  api/agent/route.ts        OpenRouter call + offline fallback; returns Layout JSON
  layout.tsx                fonts (Inter + Source Serif 4), metadata
  globals.css               palette, motion tokens, focus rings, scrollbars

primitives/                 16 components — the kit
  manifest.ts               machine-readable API surfaced to the agent
  index.ts                  barrel
  (16 .tsx files)

lib/
  layout-schema.ts          JSON layout tree types
  render-layout.tsx         recursive JSON → React renderer
  default-layout.ts         day-one layout (vocabulary matches the agent's)
  fake-agent.ts             6 hand-written layouts (offline path)
  openrouter.ts             OpenAI-compatible client → OpenRouter
  agent-prompt.ts           system + user prompt builders
  validate-layout.ts        manifest-driven layout validator
  layout-store.ts           localStorage persistence + 20-entry history
  notes-store.tsx           live notes context + hooks + [[mention]] parser
  search-context.tsx        global search query

agent/
  AgentPanel.tsx            slide-over with all three customization paths
  ChatPanel.tsx             typed prompt input
  MoodPicker.tsx            tap mood → pick one of three live previews
  HistoryPanel.tsx          restore prior layouts
  api-client.ts             typed fetch wrappers

data/
  notes.ts                  ~12 seed notes (used on first load)

MANIFESTO.md                the argument (~20,000 words, deep-dives)
README.md                   this file
.env.example                environment config template
package.json                deps + scripts
tailwind.config.ts          palette, fonts, shadow tokens
```

---

## Tech stack

- **Next.js 14** (App Router)
- **React 18** + **TypeScript** (strict)
- **Tailwind CSS** with a custom palette and typography
- **OpenAI SDK** pointed at **OpenRouter** (one provider, every model)
- **Inter** (variable) + **Source Serif 4** (variable) via `next/font/google`
- Storage: `localStorage`. No database.

The whole app, including the agent loop, runs locally. No backend
required beyond the Next.js route handler that proxies to OpenRouter.

---

## What this prototype is and isn't

It **is** a working notes app that demonstrates dynamic interfaces
end-to-end. You can use it. State persists. The agent loop closes in
seconds. Production build is ~12 kB for the page, ~100 kB first-load JS.

It is **not**:

- A production-shaped product. No auth, no sync, no multi-user, no
  encryption-at-rest.
- A demonstration of **Ring 2** (middleware mutation) or **Ring 3**
  (schema mutation). The MANIFESTO argues those are where the real
  prize is and explains why we deferred them.
- A finished argument. The manifesto is one shape of an answer, not the
  answer.

The prototype exists so the manifesto doesn't have to be only words.

---

## License

MIT. Take it. Bend it.
