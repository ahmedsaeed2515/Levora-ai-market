import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#08090E",
          surface: "#0E121B",
          card: "#141926",
          border: "#1E2638",
          teal: {
            DEFAULT: "#0D9488",
            hover: "#0F766E",
            light: "#CCFBF1",
            glow: "rgba(13, 148, 136, 0.18)",
          },
          gold: {
            DEFAULT: "#F59E0B",
            dark: "#D97706",
            light: "#FEF3C7",
            glow: "rgba(245, 158, 11, 0.2)",
          },
          emerald: {
            DEFAULT: "#10B981",
            dark: "#047857",
            light: "#ECFDF5",
          },
          coral: "#EF4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-arabic)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
