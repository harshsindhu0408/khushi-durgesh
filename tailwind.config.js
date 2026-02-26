/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        romantic: {
          50: "#fff0f3",
          100: "#ffe0e6",
          200: "#ffc2cc",
          300: "#ff99a8",
          400: "#ff5c77",
          500: "#ff2449",
          600: "#f0002b",
          700: "#c80020",
          800: "#a6001d",
          900: "#8a041c",
          950: "#4d000a",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "sans-serif"],
        script: ['"Dancing Script"', "cursive"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
