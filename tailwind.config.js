/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: "#D32F2F"
      },
      borderRadius: {
        '2xl': '1rem',
      }
    },
  },
  plugins: [],
};
