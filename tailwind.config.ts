import type { Config } from "tailwindcss";
import { PluginAPI } from "tailwindcss/types/config";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: { xs: "425px" },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        pixels: ["Tiny5", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        green: "#4FAF44",
        yellow: "#F6EB14",
        background: "var(--background-color)",
        "text-primary": "var(--text-color)",
        foreground: "var(--back-color)",
        g1: "var(--gray-1)",
        g2: "var(--gray-2)",
        overlay: "var(--overlay)",
      },
    },
  },
  plugins: [
    function ({ addVariant }: PluginAPI) {
      addVariant("child", "& > *");
    },
  ],
};
export default config;
