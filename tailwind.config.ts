import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/hooks/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
    "./src/utils/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#020617",
          softer: "#020617",
          soft: "#0F172A"
        },
        primary: {
          900: "#020617",
          800: "#0F172A"
        },
        accent: {
          purple: "#7C3AED",
          cyan: "#22D3EE",
          amber: "#F59E0B"
        }
      },
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "SF Pro Text", "sans-serif"],
        mono: ["ui-monospace", "SF Mono", "Menlo", "monospace"]
      },
      borderRadius: {
        glass: "24px"
      },
      boxShadow: {
        "neon-purple": "0 0 40px rgba(124, 58, 237, 0.45)",
        "neon-cyan": "0 0 40px rgba(34, 211, 238, 0.45)"
      },
      backgroundImage: {
        "radial-faded":
          "radial-gradient(circle at top, rgba(124,58,237,0.2), transparent 60%)",
        "radial-cyan":
          "radial-gradient(circle at bottom, rgba(34,211,238,0.18), transparent 55%)"
      },
      backdropBlur: {
        glass: "24px"
      },
      animation: {
        "soft-pulse": "soft-pulse 4s ease-in-out infinite",
        "float-slow": "float-slow 10s ease-in-out infinite"
      },
      keyframes: {
        "soft-pulse": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" }
        },
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" }
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
