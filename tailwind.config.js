/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] },
      colors: {
        brand: { purple: '#a371f7', pink: '#f778ba', blue: '#58a6ff' }
      }
    }
  },
  plugins: []
}
