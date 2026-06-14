import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fff8ed",
        paper: "#fffdf7",
        ember: "#e95a32",
        safety: "#c93a2d",
        mint: "#dff5e8",
        skysoft: "#e7f4ff",
        lilac: "#f0e9ff",
        ink: "#2f2a25"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(80, 56, 30, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
