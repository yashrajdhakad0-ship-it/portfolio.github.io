import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FBF7FC",
        paper: "#FFFDFB",
        ink: "#241B35",
        inkfade: "#6B6180",
        lavender: { DEFAULT: "#D9C9F0", deep: "#B79FE0", pale: "#EFE6FA" },
        mint: { DEFAULT: "#BFF2DC", deep: "#7FDDB8", pale: "#E4FAF1" },
        blush: { DEFAULT: "#FFD3E1", deep: "#FF9FC0", pale: "#FFEEF4" },
        accent: { DEFAULT: "#FF4D7D", dark: "#E23566" },
        sun: { DEFAULT: "#FFCE54", deep: "#F5B93E" },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        blob: "42% 58% 65% 35% / 45% 40% 60% 55%",
        "blob-2": "58% 42% 38% 62% / 55% 62% 38% 45%",
      },
      keyframes: {
        morph: {
          "0%, 100%": { borderRadius: "42% 58% 65% 35% / 45% 40% 60% 55%" },
          "34%": { borderRadius: "58% 42% 38% 62% / 55% 62% 38% 45%" },
          "67%": { borderRadius: "45% 55% 52% 48% / 40% 45% 55% 60%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(var(--r, 0deg))" },
          "50%": { transform: "translateY(-14px) rotate(var(--r, 0deg))" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(var(--r, -3deg))" },
          "50%": { transform: "rotate(2deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pop: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "70%": { transform: "scale(1.06)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        morph: "morph 12s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        wiggle: "wiggle 4s ease-in-out infinite",
        marquee: "marquee 26s linear infinite",
        pop: "pop 0.5s cubic-bezier(.2,.9,.3,1.4) both",
      },
    },
  },
  plugins: [],
};
export default config;
