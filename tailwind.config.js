/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C25FF", 
        textGray: "#6B7280",
        borderGray: "#D0D5DD"
      }
    },
  },
  plugins: [],
}

