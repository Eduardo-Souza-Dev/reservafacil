import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1B3A2D",
          dark: "#0D1A14",
          light: "#2C5244",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E2C47A",
          dark: "#A07830",
        },
        cream: {
          DEFAULT: "#F5EDD6",
          dark: "#EDE0C0",
        },
        primary: {
          DEFAULT: "#005ab4",
          container: "#0873df",
          fixed: "#d6e3ff",
          "fixed-dim": "#aac7ff",
        },
        secondary: {
          DEFAULT: "#465f89",
          container: "#b7cfff",
          "on-container": "#405882",
        },
        tertiary: {
          DEFAULT: "#964400",
          container: "#bd5700",
          fixed: "#ffdbc9",
          "fixed-dim": "#ffb68c",
        },
        surface: {
          DEFAULT: "#f9f9ff",
          dim: "#d8dae3",
          bright: "#f9f9ff",
          container: {
            DEFAULT: "#ecedf7",
            low: "#f2f3fd",
            high: "#e6e8f1",
            highest: "#e0e2ec",
            lowest: "#ffffff",
          },
        },
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
        },
        outline: {
          DEFAULT: "#717785",
          variant: "#c1c6d5",
        },
        "on-primary": "#ffffff",
        "on-primary-container": "#fefcff",
        "on-secondary": "#ffffff",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#fffbff",
        "on-surface": "#181c22",
        "on-surface-variant": "#414753",
        "on-error": "#ffffff",
        "inverse-surface": "#2d3038",
        "inverse-primary": "#aac7ff",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 20px 40px rgba(27,58,45,0.06)",
        "card-hover": "0 32px 56px rgba(27,58,45,0.12)",
        modal: "0 40px 80px rgba(27,58,45,0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
