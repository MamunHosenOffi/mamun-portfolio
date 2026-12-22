import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        surface: {
          light: "#ffffff",
          "light-secondary": "#f8fafc",
          dark: "#0b0f14",
          "dark-secondary": "#131a23",
        },
        accent: {
          DEFAULT: "#0f766e",
          soft: "#14b8a6",
        },
      },
    },
  },
  plugins: [],
};

export default config;
