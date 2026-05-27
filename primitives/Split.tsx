import * as React from "react";

export type SplitProps = {
  children?: React.ReactNode;
  leftWidth?: string;
  divider?: boolean;
  responsive?: boolean;
};

export function Split({
  children,
  leftWidth = "260px",
  divider = true,
  responsive = true,
}: SplitProps) {
  const kids = React.Children.toArray(children);
  const left = kids[0] ?? null;
  const right = kids[1] ?? null;
  return (
    <div
      className={`flex ${responsive ? "flex-col md:flex-row" : "flex-row"} min-h-0`}
    >
      <aside
        className={`shrink-0 ${
          divider ? "md:border-r border-chalk" : ""
        } ${responsive ? "w-full md:w-auto" : ""} bg-bg`}
        style={{ flexBasis: leftWidth, maxWidth: "100%" }}
      >
        <div className="md:sticky md:top-[56px] md:max-h-[calc(100vh-56px)] md:overflow-y-auto p-3.5">
          {left}
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-6 py-10 md:px-12 md:py-14 bg-paper">
        {right}
      </main>
    </div>
  );
}
