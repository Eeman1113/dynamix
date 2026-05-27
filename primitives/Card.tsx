import * as React from "react";

export type CardProps = {
  children?: React.ReactNode;
  title?: string;
  tone?: "paper" | "ink" | "accent";
  padding?: "tight" | "normal" | "loose";
};

const toneMap = {
  paper: "bg-paper border-chalk text-ink",
  ink: "bg-ink text-paper border-ink",
  accent: "bg-accent text-paper border-accent",
};

const padMap = { tight: "p-3", normal: "p-5", loose: "p-7" };

export function Card({
  children,
  title,
  tone = "paper",
  padding = "normal",
}: CardProps) {
  return (
    <section className={`rounded-2xl border ${toneMap[tone]} ${padMap[padding]} shadow-soft`}>
      {title ? (
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">
          {title}
        </h3>
      ) : null}
      {children}
    </section>
  );
}
