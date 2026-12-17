import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  important: "#__docusaurus",
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--ba-brand)",
          text: "var(--ba-brand-text)",
          tint: "var(--ba-brand-tint)",
          ok: "var(--ba-ok)",
          lettuce: "var(--ba-lettuce)",
          tomato: "var(--ba-tomato)",
          cheese: "var(--ba-cheese)",
          err: "var(--ba-err)",
        },
        surface: {
          DEFAULT: "var(--ba-bg)",
          secondary: "var(--ba-bg-secondary)",
          card: "var(--ba-card)",
          elevated: "var(--ba-card-elevated)",
          border: "var(--ba-border)",
          "border-strong": "var(--ba-border-strong)",
        },
        ink: {
          DEFAULT: "var(--ba-text)",
          secondary: "var(--ba-text-secondary)",
          muted: "var(--ba-text-muted)",
        },
        win: {
          DEFAULT: "var(--ba-win-bg)",
          bar: "var(--ba-win-bar)",
          border: "var(--ba-win-border)",
          text: "var(--ba-win-text)",
          muted: "var(--ba-win-muted)",
        },
      },
      fontFamily: {
        sans: ["Geist Variable", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque Variable", "Geist Variable", "system-ui", "sans-serif"],
        mono: ["Geist Mono Variable", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "ba-sm": "var(--ba-shadow-sm)",
        "ba-md": "var(--ba-shadow-md)",
        "ba-win": "var(--ba-shadow-win)",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      transitionTimingFunction: {
        DEFAULT: "ease-out",
      },
      maxWidth: {
        content: "76rem",
        prose: "72rem",
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
};

export default config;
