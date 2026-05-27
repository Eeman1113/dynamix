import * as React from "react";

export type HeroProps = {
  greeting?: string;
  subline?: string;
  size?: "small" | "medium" | "large";
};

const sizeMap = { small: "py-3", medium: "py-6", large: "py-10" };
const titleMap = {
  small: "text-2xl",
  medium: "text-4xl",
  large: "text-6xl",
};

export function Hero({
  greeting = "Welcome back",
  subline = "your second brain, your shape",
  size = "medium",
}: HeroProps) {
  return (
    <header className={sizeMap[size]}>
      <h1 className={`font-serif tracking-tight2 ${titleMap[size]}`}>
        {greeting}
      </h1>
      {subline ? (
        <p className="mt-2 text-ink/55">{subline}</p>
      ) : null}
    </header>
  );
}
