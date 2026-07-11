/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#09090B',
        secondary: '#111827',
        gold: '#D4AF37',
        frenchBlue: '#0055A4'
      },
      boxShadow: {
        glow: '0 0 70px rgba(212, 175, 55, 0.18)',
        card: '0 30px 80px rgba(0, 0, 0, 0.22)'
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
