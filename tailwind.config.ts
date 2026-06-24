import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#181818",
        clay: "#B64A2A",
        leaf: "#2F6B4F",
        cream: "#FFF8EC",
        paper: "#FFFDF8"
      },
      boxShadow: {
        panel: "0 18px 60px rgba(24, 24, 24, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
