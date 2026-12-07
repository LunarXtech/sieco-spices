/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0E0A07',
        espresso: '#18110C',
        cinnamon: '#9E622B',
        gold: '#C8923E',
        amberlight: '#E6BC73',
        parchment: '#F6EFE6',
        cream: '#FBF7F2',
        forest: '#1D3324',
        leaf: '#386641',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
