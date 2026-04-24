/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: "#1E3A8A", // Primary: Deep Blue (trust)
          orange: "#F97316", // Secondary: Orange (urgency)
          light: "#F9FAFB", // Background
          dark: "#111827", // Darker text
          accent: "#3B82F6", // Lighter blue for highlights
        }
      },
      boxShadow: {
        'soft': '0 2px 10px -3px rgba(6,81,237,0.1)',
        'float': '0 8px 30px rgba(0,0,0,0.04)',
      }
    },
  },
  plugins: [],
}
