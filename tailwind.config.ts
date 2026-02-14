import type { Config } from "tailwindcss";

const config: Config = {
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
        primary: { DEFAULT: "#2563eb", 50: "#eff6ff", 100: "#dbeafe", 600: "#2563eb", 700: "#1d4ed8" },
        accent: { DEFAULT: "#7c3aed", 400: "#a78bfa", 500: "#8b5cf6", 600: "#7c3aed" },
        surface: { DEFAULT: "#1e293b", 100: "#f1f5f9", 200: "#e2e8f0", 800: "#334155" },
      },
    },
  },
  plugins: [],
};
export default config;
