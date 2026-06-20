import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-navy": "#1B4D89",
        "navy-deep": "#0F2F52",
        "solar-amber": "#F5A623",
        "growth-green": "#5BB430",
        ink: "#111827",
        "ink-muted": "#5B6472",
        "bg-light": "#F7F9FC",
        "bg-muted": "#E8EDF3",
        "border-subtle": "#D8E0EA",
        white: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // scale from the design system (px-based, with sensible line-heights)
        small: ["0.875rem", { lineHeight: "1.4", letterSpacing: "0.08em" }],
        body: ["1.0625rem", { lineHeight: "1.6" }],
        h3: ["1.5rem", { lineHeight: "1.25" }],
        h2: ["2.5rem", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        h1: ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        display: ["4rem", { lineHeight: "1.04", letterSpacing: "-0.02em" }],
      },
      spacing: {
        // design spacing scale (4/8/16/24/32/48/64/96)
        "1": "0.25rem",
        "2": "0.5rem",
        "4": "1rem",
        "6": "1.5rem",
        "8": "2rem",
        "12": "3rem",
        "16": "4rem",
        "24": "6rem",
      },
      borderRadius: {
        DEFAULT: "10px",
        card: "10px",
        pill: "999px",
      },
      maxWidth: {
        site: "1280px",
      },
      boxShadow: {
        // layered soft shadow: tight + wide diffuse + 1px top highlight
        card: "inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 6px rgba(15,47,82,0.08), 0 22px 48px -16px rgba(15,47,82,0.20)",
        "card-hover":
          "inset 0 1px 0 rgba(255,255,255,0.95), 0 6px 14px rgba(15,47,82,0.10), 0 34px 64px -16px rgba(15,47,82,0.30)",
        btn: "0 10px 26px -6px rgba(245,166,35,0.45), inset 0 1px 0 rgba(255,255,255,0.55)",
        "btn-green": "0 10px 26px -6px rgba(91,180,48,0.45), inset 0 1px 0 rgba(255,255,255,0.4)",
        header: "0 2px 16px rgba(15,47,82,0.08)",
      },
      backgroundImage: {
        "dawn-hero":
          "radial-gradient(120% 120% at 85% 110%, rgba(245,166,35,0.55) 0%, rgba(245,166,35,0.12) 38%, rgba(245,166,35,0) 60%), linear-gradient(125deg, #0F2F52 0%, #1B4D89 62%, #2A6FB5 100%)",
        // calmer navy band for mid-page dark sections (amber added via the glow prop)
        "navy-band": "linear-gradient(135deg, #0F2F52 0%, #163F6C 55%, #1B4D89 100%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "sun-pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.85" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "sun-pulse": "sun-pulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
