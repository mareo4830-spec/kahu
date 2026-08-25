/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        gold: {
          50: '#faf6ee',
          100: '#f3ead4',
          200: '#e6d4a8',
          300: '#d4b876',
          400: '#c9a55c',
          500: '#b8923f',
          600: '#9c7a30',
          700: '#7a5e24',
        },
      },
      boxShadow: {
        'gold-glow': '0 0 40px rgba(201,165,92,0.18)',
        'gold-glow-lg': '0 0 70px rgba(201,165,92,0.28)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 60s linear infinite',
      },
    },
  },
  plugins: [],
};
