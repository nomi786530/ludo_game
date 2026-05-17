/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        '15': 'repeat(15, minmax(0, 1fr))',
      },
      gridTemplateRows: {
        '15': 'repeat(15, minmax(0, 1fr))',
      },
      colors: {
        ludo: {
          red: '#EF4444',    // Tailwind red-500
          green: '#22C55E',  // Tailwind green-500
          yellow: '#EAB308', // Tailwind yellow-500
          blue: '#3B82F6',   // Tailwind blue-500
          safe: '#9CA3AF',   // Tailwind gray-400
          track: '#FFFFFF'
        }
      }
    },
  },
  plugins: [],
}
