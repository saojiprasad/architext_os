import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05070d",
        panel: "rgba(11, 16, 28, 0.78)",
        line: "rgba(148, 163, 184, 0.18)",
        cyan: "#28d3ff",
        mint: "#5dffbe",
        coral: "#ff6b81",
        amber: "#ffbf47"
      },
      boxShadow: {
        glow: "0 0 36px rgba(40, 211, 255, 0.24)",
        node: "0 20px 70px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(148,163,184,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.08) 1px, transparent 1px)"
      },
      animation: {
        pulseFlow: "pulseFlow 1.6s ease-in-out infinite",
        float: "float 5s ease-in-out infinite"
      },
      keyframes: {
        pulseFlow: {
          "0%, 100%": { opacity: "0.42" },
          "50%": { opacity: "1" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
