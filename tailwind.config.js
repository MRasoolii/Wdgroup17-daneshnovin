/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#063F3B",
          hover: "#042E2B",
          teal: "#0F6E67",
          mint: "#97D8C6",
          mid: "#5BB5A2",
        },
        surface: {
          page: "#F4FAF8",
          card: "#E8F4F0",
          soft: "#F6FAFA",
          note: "#EEF6F4",
        },
      },
      fontFamily: {
        vazir: ["Vazirmatn", "Tahoma", "sans-serif"],
      },
    },
  },
  plugins: [],
};
