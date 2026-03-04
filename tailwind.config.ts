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
        paper: "#f5f0e8",
        ink: "#1a1a1a",
        grid: "#2d2d2d",
        cell: "#ffffff",
      },
    },
  },
  plugins: [],
};
export default config;
