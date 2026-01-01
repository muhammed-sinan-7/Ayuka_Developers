/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // professional blue
        secondary: '#7c3aed', // elegant purple
        accent: '#f59e0b', // warm orange
        dark: '#1e293b',
        light: '#f8fafc',
      },
    },
  },
  plugins: [],
}
