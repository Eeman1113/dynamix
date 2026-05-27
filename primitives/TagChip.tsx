import * as React from "react";

export type TagChipProps = {
  label: string;
  emphasis?: "muted" | "normal" | "loud";
};

const emphasisMap = {
  muted: "bg-chalk-soft text-ink/55",
  normal: "bg-chalk text-ink/80",
  loud: "bg-accent text-paper",
};

export function TagChip({ label, emphasis = "normal" }: TagChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-[2px] text-[11px] font-medium tracking-wide ${emphasisMap[emphasis]}`}
    >
      #{label}
    </span>
  );
}
