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
        uh: {
          red: "#C8102E",
          "red-700": "#A00C24",
          "red-800": "#7A0B1D",
          "red-100": "#FBE1E5",
          "red-50": "#FDF2F4",
        },
      },
    },
  },
  plugins: [],
};

export default config;
