/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#10211c',
          soft: '#2a3f38',
        },
        mist: '#f4f6f5',
        brand: {
          DEFAULT: '#0f766e',
          deep: '#115e59',
          soft: '#e7f5f3',
          mist: '#9fd5cf',
        },
      },
      boxShadow: {
        soft: '0 12px 32px rgba(16, 33, 28, 0.06)',
        brand: '0 6px 14px rgba(15, 118, 110, 0.18)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
