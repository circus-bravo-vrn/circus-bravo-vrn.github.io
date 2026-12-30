/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        velvet: {
          950: '#6b0000',
          900: '#8c0100',
          800: '#bd0101',
          700: '#d80305',
          600: '#fb0609',
          500: '#fe2a1d'
        },
        gold: {
          100: '#fdf6e2',
          200: '#f7e5b2',
          300: '#efd07c',
          400: '#e2b84c',
          500: '#d4af37',
          600: '#b38b22',
          700: '#8a6714'
        }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif']
      }
    }
  }
};
