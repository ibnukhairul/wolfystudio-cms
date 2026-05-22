/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#06040f',
        deep: '#0d0820',
        surface: '#120f28',
        panel: '#1a1638',
        border: '#2a2250',
        'purple-midnight': '#3d1f7a',
        'purple-core': '#6c3fc7',
        'purple-bright': '#9b6ef3',
        'purple-glow': '#b48af7',
        'accent-cyan': '#4fc4cf',
        'accent-rose': '#f06292',
        'text-primary': '#ece8ff',
        'text-secondary': '#9188b8',
        'text-muted': '#5c5480',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}