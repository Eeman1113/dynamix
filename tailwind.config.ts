import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./primitives/**/*.{ts,tsx}",
    "./agent/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f7f4ed",
        paper: "#ffffff",
        ink: "#0f0f0f",
        chalk: "#e7e1d3",
        "chalk-soft": "#efeadd",
        accent: "#d7421d",
        "accent-soft": "#fbe5dd",
        highlight: "#f3da7f",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
      letterSpacing: {
        tight2: "-0.03em",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,15,15,0.04), 0 8px 24px -8px rgba(15,15,15,0.08)",
        lift: "0 2px 6px rgba(15,15,15,0.06), 0 24px 48px -16px rgba(15,15,15,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
