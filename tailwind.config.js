/** @type {import('tailwindcss').Config} */
import colors from "tailwindcss/colors";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        cus: "-84px 41px 250px -40px rgba(0, 0, 0, 0.85)",
      },
      colors: {
        "dark-blue": "#011632",
        "mid-blue": "#1376F8",
        "light-blue": "#E6F6FE",
        "sky-blue": "#25B4F8",
        "body-text": "#3C4959",
        success: "#17BF28",
        warning: "#EC942C",
        error: "#3C4959",
      },
      fontFamily: {
        Inter: ["Inter", "sans-serif"],
      },
      fontSize: {
        12: "0.75rem",
        14: "0.875rem",
        16: "1rem",
        18: "1.125rem",
        30: "1.875rem",
        36: "2.25rem",
        38: "2.375rem",
        42: "2.625rem",
        46: "2.875rem",
        84: "5.25rem",
        70: "4.375rem",
        64: "4rem",
        28: "1.75rem",
        24: "1.5rem",
        22: "1.375rem",
        20: "1.25rem",
      },
    },
  },
  plugins: [],
};
