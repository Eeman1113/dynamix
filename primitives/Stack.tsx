import * as React from "react";

export type StackProps = {
  children?: React.ReactNode;
  gap?: "tight" | "normal" | "loose";
  align?: "start" | "center" | "stretch";
};

const gapMap = { tight: "gap-2", normal: "gap-4", loose: "gap-8" };
const alignMap = {
  start: "items-start",
  center: "items-center",
  stretch: "items-stretch",
};

export function Stack({
  children,
  gap = "normal",
  align = "stretch",
}: StackProps) {
  return (
    <div className={`flex flex-col ${gapMap[gap]} ${alignMap[align]}`}>
      {children}
    </div>
  );
}
