import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blackDeep: "#0B0B0B",
        gold: "#C9A14A",
        slateDark: "#111111",
      },
      boxShadow: {
        glow: "0 0 30px rgba(201, 161, 74, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
