import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#0A0E15",
        "night-2": "#0E141E",
        surface: "#141C29",
        "surface-2": "#1A2433",
        line: "rgba(255,255,255,0.08)",
        "line-strong": "rgba(255,255,255,0.14)",
        cream: "#F3F1EA",
        muted: "#98A4B8",
        faint: "#6C7A90",
        lamp: "#F5C664",
        "lamp-soft": "rgba(245,198,100,0.12)",
        gpt: "#10A37F",
        claude: "#D97757",
        gemini: "#5B8DEF",
        good: "#4ADE80",
        warn: "#FBBF24",
        bad: "#F87171",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Segoe UI",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 30px -22px rgba(0,0,0,0.9)",
        lamp: "0 0 30px -6px rgba(245,198,100,0.35)",
        sheet: "0 -20px 60px -20px rgba(0,0,0,0.8)",
      },
      borderRadius: {
        xl2: "20px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.96) translateY(6px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        blink: {
          "0%, 80%, 100%": { opacity: "0.25", transform: "translateY(0)" },
          "40%": { opacity: "1", transform: "translateY(-2px)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.35s cubic-bezier(0.22,1,0.36,1) both",
        popIn: "popIn 0.28s cubic-bezier(0.22,1,0.36,1) both",
        blink: "blink 1.2s infinite",
        glow: "glow 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
