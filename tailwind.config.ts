import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f2fbf5",
          100: "#ddf7e6",
          500: "#22a35a",
          600: "#168246",
          900: "#123d2a"
        }
      },
      boxShadow: {
        soft: "0 8px 24px rgba(18, 61, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
