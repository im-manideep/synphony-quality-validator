/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        synphony: {
          dark: '#0a0a0a',
          darker: '#050505',
          orange: '#ff5722',
          'orange-light': '#ff7043',
          gray: '#1a1a1a',
          'gray-light': '#2a2a2a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
