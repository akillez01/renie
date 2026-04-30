/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#071226',
        aurora: '#4d2d89',
        goldleaf: '#D2A74A',
        forest: '#1d5f53'
      }
    }
  },
  plugins: []
}
