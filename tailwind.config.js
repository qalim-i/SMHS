/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        raspberry: '#89023e',
        rose: '#cc7178',
        blush: '#ffd9da',
        blush2: '#f3e1dd',
        ice: '#ddfff7',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 10px 25px rgba(0,0,0,0.08)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #ffd9da 0%, #f3e1dd 50%, #ddfff7 100%)',
      },
    },
  },
  plugins: [],
}
