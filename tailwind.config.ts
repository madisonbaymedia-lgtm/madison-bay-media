import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#EEEEF0",
        ink: "#0D0D0D",
        accent: "#1A5CFF",
        muted: "#6B7280",
        card: "#F7F7F8",
        border: "#E0E0E4",
      },
      fontFamily: {
        display: ["var(--font-jakarta)"],
        body: ["var(--font-jakarta)"],
      },
    },
  },
  plugins: [],
};
export default config;
