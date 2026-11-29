/** @type {import('tailwindcss').Config} */
module.exports = {
content: [
  "./*.html",
  "./pages/**/*.html",
  "./src/**/*.{html,js}",
],

  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif'],
      },

      colors: {
        'ice-white': '#E0F7FA',
        'dark-teal': '#006064',
        'deep-teal': '#00838F',
        'turquoise': '#26C6DA',
        'light-cyan': '#B2EBF2',
        'aqua': '#4DD0E1',
      },
    },
  },

  plugins: [],
}
