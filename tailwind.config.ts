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
        night: "#071525",
        deep: "#0f2a44",
        ink: "#122033",
        horizon: "#c45c48",
        coral: "#e07a5f",
        gold: "#f0d078",
        cream: "#fff6eb",
        mist: "#a8c5d4",
        seafoam: "#5eb3a8",
        blush: "#f4c4b8",
      },
      fontFamily: {
        display: ["Fredoka", "sans-serif"],
        body: ["Nunito", "sans-serif"],
        accent: ["Fredoka", "sans-serif"],
      },
      backgroundImage: {
        "sky-cinema":
          "linear-gradient(180deg, #071525 0%, #0f2a44 28%, #1a3a55 48%, #8b4a3c 72%, #c45c48 88%, #f0a060 100%)",
        "section-soft":
          "linear-gradient(180deg, #fff6eb 0%, #f8ebe0 50%, #f0e4d8 100%)",
        "card-glow":
          "radial-gradient(ellipse at 30% 20%, rgba(240,208,120,0.18), transparent 55%)",
      },
      boxShadow: {
        lantern: "0 0 40px rgba(240, 208, 120, 0.35)",
        soft: "0 20px 50px rgba(7, 21, 37, 0.12)",
        reel: "0 12px 40px rgba(18, 32, 51, 0.2)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        drift: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "100%": { transform: "scale(1.55)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        twinkle: "twinkle 3.2s ease-in-out infinite",
        drift: "drift 60s linear infinite",
        "pulse-ring": "pulseRing 1.8s ease-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
