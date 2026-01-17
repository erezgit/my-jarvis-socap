/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0d0d0d',
        foreground: '#e6edf3',
        card: '#1a1a1a',
        border: '#333',
        muted: '#6e7681',
      },
    },
  },
  plugins: [],
}
