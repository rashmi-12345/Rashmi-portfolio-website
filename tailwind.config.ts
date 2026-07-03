import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        indigoDeep: "#1b1464",
        electric: "#1d7cff",
        charcoal: "#0b0f19",
        ink: "#111827"
      },
      boxShadow: {
        glow: "0 0 32px rgba(29, 124, 255, 0.25)",
        premium: "0 24px 70px rgba(15, 23, 42, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Inter", "sans-serif"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        gradient: "gradient 8s ease infinite"
      }
    }
  },
  plugins: []
};

export default config;
