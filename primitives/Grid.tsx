import * as React from "react";

export type GridProps = {
  children?: React.ReactNode;
  cols?: 1 | 2 | 3 | 4;
  gap?: "tight" | "normal" | "loose";
};

const colsMap = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
};

const gapMap = { tight: "gap-2", normal: "gap-4", loose: "gap-8" };

export function Grid({ children, cols = 2, gap = "normal" }: GridProps) {
  return <div className={`grid ${colsMap[cols]} ${gapMap[gap]}`}>{children}</div>;
}
