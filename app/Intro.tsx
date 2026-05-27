"use client";
import * as React from "react";

const SEEN_KEY = "dynamix:intro-seen:v1";

type Props = { onShapeIt: () => void };

export function Intro({ onShapeIt }: Props) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      if (window.localStorage.getItem(SEEN_KEY) !== "1") setOpen(true);
    } catch {
      /* private mode */
    }
  }, []);

  function dismiss() {
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/30 px-4 fade-in">
      <div className="w-full max-w-xl rounded-2xl border border-chalk bg-paper p-8 shadow-lift slide-in-right">
        <div className="text-xs uppercase tracking-[0.18em] text-ink/40">
          dynamix · a working manifesto
        </div>
        <h1 className="mt-3 font-serif text-4xl leading-[1.05] tracking-tight2">
          Software that bends
          <br />
          into your shape.
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
          Every user accepts the same interface because customization used to
          cost more than they were worth. Coding agents broke that equation.
          Now every user can have a forward-deployed engineer of their own —
          and this app is shipped expecting them to use one.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
          dynamix is a real notes app, and a research probe. Type, write,
          search — or reshape the entire interface with one tap.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              dismiss();
              setTimeout(onShapeIt, 100);
            }}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink/90"
          >
            shape it ✱
          </button>
          <button
            onClick={dismiss}
            className="rounded-full border border-chalk px-5 py-2.5 text-sm text-ink/70 hover:border-ink/40"
          >
            just let me use it
          </button>
        </div>
      </div>
    </div>
  );
}
