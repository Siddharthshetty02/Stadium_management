/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0d0d12",
        card: "#222228",
        primary: "#5c4dff",
        "primary-hover": "#4a3cce",
        secondary: "#2b2b36",
        accent: "#ff4d6d",
        muted: "#a1a1aa",
        foreground: "#ffffff"
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem'
      }
    },
  },
  plugins: [],
}
