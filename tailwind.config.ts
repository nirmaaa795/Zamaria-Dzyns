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
        ivory: "#F8F4EC",
        cream: "#F1E8DA",
        gold: {
          DEFAULT: "#B8955B",
          dark: "#9A7A44",
          light: "#D4B47C",
        },
        charcoal: "#211D1C",
        zd: {
          black: "#111111",
          charcoal: "#211D1C",
          gold: "#B8955B",
          goldDark: "#9A7B44",
          goldLight: "#D4B47C",
          ivory: "#F8F4EC",
          cream: "#F1E8DA",
          white: "#FFFFFF",
          muted: "#7A736E",
          placeholder: "#E8DFC8",
          placeholderBorder: "#D8CEB6",
          border: "#E7DFD5",
          borderDark: "#2A2524",
        },
      },
      fontFamily: {
        heading: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      screens: {
        xs: "480px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
