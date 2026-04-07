/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f172a',
        primary: '#7C3AED',
        primaryDark: '#5B21B6',
        secondary: '#1e293b'
      }
    },
  },
  plugins: [],
}
