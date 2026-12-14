import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
        zmx: ["var(--font-zhi-mang-xing)"],
        zdf: ["var(--font-zhi-yong-datong-font)"],
      },
    },
  },
  plugins: [],
};
export default config;
