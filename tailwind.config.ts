import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101115",
        graphite: "#191b21",
        panel: "#22242b",
        mist: "#edecec",
        muted: "#aeb5be",
        line: "rgba(237, 236, 236, 0.16)",
        acid: "#edecec",
        ember: "#c8b99c",
        violet: "#d8d3c7"
      },
      boxShadow: {
        glow: "0 0 80px rgba(237, 236, 236, 0.08)",
        card: "0 18px 50px rgba(0, 0, 0, 0.22)"
      },
      fontFamily: {
        sans: ["var(--font-briefing)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;
