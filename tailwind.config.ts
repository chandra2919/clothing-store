import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black:    "#0A0A0A",
          surface:  "#111111",
          card:     "#161616",
          border:   "#1E1E1E",
          white:    "#F2EDE6",
          cream:    "#EDE5D8",
          muted:    "#6B6B6B",
          subtle:   "#3A3A3A",
          gold:     "#C4A35A",
          "gold-light": "#D9BA7A",
          beige:    "#DDD0BE",
          charcoal: "#1A1A1A",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans:  ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(5rem, 13vw, 13rem)", { lineHeight: "0.85", letterSpacing: "-0.03em" }],
        "display-xl":  ["clamp(3.5rem, 9vw, 9rem)",  { lineHeight: "0.88", letterSpacing: "-0.02em" }],
        "display-lg":  ["clamp(2.5rem, 6vw, 6rem)",  { lineHeight: "0.92", letterSpacing: "-0.02em" }],
        "display-md":  ["clamp(1.75rem, 3.5vw, 3.5rem)", { lineHeight: "1.0" }],
        "display-sm":  ["clamp(1.25rem, 2vw, 2rem)",  { lineHeight: "1.1" }],
      },
      spacing: {
        "section-y":  "clamp(5rem, 10vw, 10rem)",
        "section-px": "clamp(1.5rem, 5vw, 6rem)",
      },
      animation: {
        marquee:         "marquee 40s linear infinite",
        "marquee-slow":  "marquee 70s linear infinite",
        "spin-slow":     "spin 12s linear infinite",
        "fade-in":       "fadeIn 0.8s ease forwards",
        shimmer:         "shimmer 2s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%":   { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gold-shimmer":    "linear-gradient(90deg, transparent, rgba(196,163,90,0.15), transparent)",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "1200": "1200ms",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
