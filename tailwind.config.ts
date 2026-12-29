import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: {
          50: "#fafafa",
          100: "#f4f4f5",
          200: "#e4e4e7",
          800: "#27272a",
          900: "#121215",
          950: "#09090b",
        },
        brand: {
          emerald: "#047857",
          emeraldDark: "#065f46",
          amber: "#b45309",
          amberDark: "#92400e",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        handwriting: ["var(--font-handwriting)", "cursive"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        "glass-pill":
          "0 1px 2px rgba(9, 9, 11, 0.05), 0 10px 30px -6px rgba(9, 9, 11, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        "glass-pill-dark":
          "0 1px 2px rgba(0, 0, 0, 0.45), 0 12px 32px -6px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
        "tactile-card":
          "0 1px 2px rgba(9, 9, 11, 0.04), 0 12px 32px -8px rgba(9, 9, 11, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
        "tactile-card-dark":
          "0 1px 2px rgba(0, 0, 0, 0.4), 0 14px 36px -8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.07)",
        "tactile-card-hover":
          "0 2px 4px rgba(4, 120, 87, 0.06), 0 20px 44px -10px rgba(4, 120, 87, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        "tactile-card-hover-dark":
          "0 2px 6px rgba(0, 0, 0, 0.5), 0 22px 48px -10px rgba(16, 185, 129, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
      },
      animation: {
        "spin-slow": "spin 14s linear infinite",
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
