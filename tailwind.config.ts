import type { Config } from "tailwindcss";

/**
 * SATR. design tokens.
 * Strict 3-colour palette: #060606 (black), #FDF9EF (warm cream), #FF700A (orange).
 * Orange is reserved for hairline rules, indices and small details.
 * Everything here is lifted verbatim from the approved index.html design system.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    // Only the breakpoints the design actually uses (mobile-first from 360px).
    screens: {
      sm: "640px",
      md: "768px",
      nav: "860px",
      lg: "1024px",
    },
    extend: {
      colors: {
        bg: "#060606",
        ink: "#FDF9EF",
        accent: "#FF700A",
        // Opacity steps derived strictly from --ink, no 4th colour.
        "ink-75": "rgba(253, 249, 239, 0.76)",
        "ink-55": "rgba(253, 249, 239, 0.56)",
        "ink-24": "rgba(253, 249, 239, 0.24)",
        "ink-14": "rgba(253, 249, 239, 0.14)",
        "ink-05": "rgba(253, 249, 239, 0.04)",
      },
      fontFamily: {
        ar: [
          '"IBM Plex Sans Arabic"',
          '"Noto Sans Arabic"',
          '"Segoe UI"',
          "Tahoma",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          '"IBM Plex Mono"',
          "ui-monospace",
          '"SFMono-Regular"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      maxWidth: {
        site: "1280px",
      },
      spacing: {
        gutter: "clamp(1rem, 2.4vw, 2rem)",
        "pad-inline": "clamp(1.25rem, 4.5vw, 3.25rem)",
        section: "clamp(3.6rem, 7vw, 6.25rem)",
      },
      borderRadius: {
        none: "0",
      },
      transitionTimingFunction: {
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        fast: "200ms",
        base: "260ms",
        reveal: "280ms",
      },
    },
  },
  plugins: [],
};

export default config;
