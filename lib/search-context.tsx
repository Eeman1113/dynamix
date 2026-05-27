"use client";
import * as React from "react";

type Ctx = { query: string; setQuery: (q: string) => void };
const SearchContext = React.createContext<Ctx | null>(null);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = React.useState("");
  return (
    <SearchContext.Provider value={{ query, setQuery }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch(): Ctx {
  const ctx = React.useContext(SearchContext);
  if (!ctx) return { query: "", setQuery: () => {} };
  return ctx;
}
