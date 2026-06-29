/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        void: "rgb(var(--color-void) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        elevated: "rgb(var(--color-elevated) / <alpha-value>)",
        hover: "rgb(var(--color-hover) / <alpha-value>)",
        neon: "rgb(var(--color-neon) / <alpha-value>)",
        "neon-soft": "rgb(var(--color-neon-soft) / <alpha-value>)",
        "ink-bright": "rgb(var(--color-ink-bright) / <alpha-value>)",
        "ink-base": "rgb(var(--color-ink-base) / <alpha-value>)",
        "ink-muted": "rgb(var(--color-ink-muted) / <alpha-value>)",
        "ink-ghost": "rgb(var(--color-ink-ghost) / <alpha-value>)",
        edge: "rgb(var(--color-edge) / <alpha-value>)",
        "priority-low": "rgb(var(--color-priority-low) / <alpha-value>)",
        "priority-medium": "rgb(var(--color-priority-medium) / <alpha-value>)",
        "priority-high": "rgb(var(--color-priority-high) / <alpha-value>)",
        "priority-urgent": "rgb(var(--color-priority-urgent) / <alpha-value>)",
        "status-done": "rgb(var(--color-status-done) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },
      borderRadius: { card: "12px", chip: "6px", pill: "9999px" },
      boxShadow: {
        "neon-sm": "0 0 8px rgba(99,102,241,0.4)",
        "neon-md": "0 0 16px rgba(99,102,241,0.5)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        "neon-pulse": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.6 },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s ease-in-out infinite",
        "neon-pulse": "neon-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
