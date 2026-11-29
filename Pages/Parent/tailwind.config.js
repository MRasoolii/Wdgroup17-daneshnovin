/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "ice-white": "#E0F7FA",
        "light-cyan": "#B2EBF2",
        "aqua": "#4DD0E1",
        "turquoise": "#26C6DA",
        "deep-teal": "#00838F",
        "dark-teal": "#006064",
      },
      fontFamily: {
        vazir: ["Vazirmatn", "Tahoma", "sans-serif"],
      },
    },
  },
  plugins: [],
};
