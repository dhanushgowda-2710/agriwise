/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f1f8e9',   // Light organic mint
          100: '#dcedc8',
          500: '#2e7d32',  // Forest green primary
          600: '#1b5e20',  // Foliage green dark
          900: '#0d3c0e',  // Deep accent
        },
        earth: {
          50: '#faf8f7',
          100: '#efebe9',  // Soil sand / background warm neutral
          900: '#4e342e',  // Rich compost brown
        },
        accent: {
          amber: '#ffb300', // Sun gold
          sky: '#0288d1',   // Irrigation blue
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'ui-sans-serif', 'system-ui'],
      }
    },
  },
  plugins: [],
}
