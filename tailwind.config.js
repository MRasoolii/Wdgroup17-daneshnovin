/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./pages/**/*.html",
    "./src/**/*.{html,js}",
  ],

  safelist: [
    'max-w-5xl',
    'md:grid-cols-2',
  ],

  theme: {
    extend: {
      fontFamily: {
        vazir: ["Vazirmatn", "Tahoma", "sans-serif"],
      },

      colors: {
        ice: "#E0F7FA",
        "ice-white": "#E0F7FA",
        lightcyan: "#B2EBF2",
        "light-cyan": "#B2EBF2",
        aqua: "#4DD0E1",
        turquoise: "#26C6DA",
        darkteal: "#006064",
        "dark-teal": "#006064",
        deepteal: "#00838F",
        "deep-teal": "#00838F",
      },
    },
  },

  plugins: [],
};