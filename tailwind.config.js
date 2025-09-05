/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: { 50:"#f2f7ff", 100:"#e6efff", 300:"#a9c8ff" }
      }
    },
  },
  plugins: [],
};
