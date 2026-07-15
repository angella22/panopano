/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: "#3E2723",
        accent: "#8B5E3C",
        soft: "#F4EDE4",
        light: "#FAF8F5",
      },
    },
  },
  plugins: [],
}
