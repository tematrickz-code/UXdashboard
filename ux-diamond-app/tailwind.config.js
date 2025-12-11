/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        discover: '#8B5CF6', // Purple
        define: '#3B82F6',   // Blue
        develop: '#F59E0B',  // Amber
        deliver: '#10B981',  // Emerald
      }
    },
  },
  plugins: [],
}
