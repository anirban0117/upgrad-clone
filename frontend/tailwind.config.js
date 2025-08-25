/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#e43f5a',
          dark: '#c23649',
        },
      },
      boxShadow: {
        soft: '0 10px 25px -10px rgba(0,0,0,0.2)'
      }
    },
  },
  plugins: [],
}
