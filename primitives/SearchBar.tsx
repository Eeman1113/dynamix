"use client";
import * as React from "react";
import { useSearch } from "@/lib/search-context";
import { NoteList } from "./NoteList";

export type SearchBarProps = {
  placeholder?: string;
  size?: "small" | "medium" | "large";
  showResults?: boolean;
};

const sizeMap = {
  small: "text-[13px] py-1.5 pl-8 pr-3",
  medium: "text-sm py-2 pl-9 pr-4",
  large: "text-base py-3 pl-11 pr-5",
};
const iconLeftMap = {
  small: "left-2.5 text-[12px]",
  medium: "left-3 text-[13px]",
  large: "left-4 text-[15px]",
};

export function SearchBar({
  placeholder = "Search…",
  size = "medium",
  showResults = true,
}: SearchBarProps) {
  const { query, setQuery } = useSearch();
  return (
    <div className="space-y-2">
      <div className="relative">
        <span
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-ink/40 ${iconLeftMap[size]}`}
        >
          ⌕
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-lg border border-chalk bg-paper outline-none placeholder:text-ink/35 focus:border-ink/40 ${sizeMap[size]}`}
        />
      </div>
      {showResults && query.trim().length > 0 ? (
        <div className="rounded-xl border border-chalk bg-paper p-2 shadow-soft">
          <div className="mb-1 px-2 pt-1 text-[10px] uppercase tracking-[0.18em] text-ink/40">
            matches for "{query}"
          </div>
          <NoteList query={query} density="compact" limit={8} />
        </div>
      ) : null}
    </div>
  );
}
