import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        kindly: {
          mint: "#e7f8f0",
          lilac: "#efe9ff",
          peach: "#ffe9dc",
          slate: "#2f3a44"
        }
      }
    }
  },
  plugins: []
};

export default config;
