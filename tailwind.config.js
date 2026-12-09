/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Self-hosted via @fontsource (see src/main.jsx). Fallbacks carry size-adjusted metrics in index.css.
      fontFamily: {
        display: ['Outfit', 'Outfit Fallback', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Jakarta Fallback', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        serifAccent: ['Instrument Serif', 'Georgia', 'serif'],
      },
      // Fluid editorial type scale (4 steps + utility sizes)
      fontSize: {
        'display-xl': ['clamp(3.25rem, 13.5vw, 9.5rem)', { lineHeight: '0.86', letterSpacing: '-0.045em' }],
        'display-lg': ['clamp(2.4rem, 6vw, 5.4rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        'display-md': ['clamp(1.9rem, 3.6vw, 3.2rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        'display-sm': ['clamp(1.35rem, 2vw, 1.75rem)', { lineHeight: '1.15', letterSpacing: '-0.025em' }],
      },
      colors: {
        paper: {
          DEFAULT: '#EFEDE6',
          soft: '#F6F4EE',
          deep: '#E6E2D6',
        },
        // Dark greens for surfaces. 600–50 are kept for backwards compatibility (neutral greys).
        ink: {
          DEFAULT: '#090E0D',
          950: '#090E0D',
          900: '#0E1514',
          850: '#131C1B',
          800: '#1A2423',
          700: '#2A3836',
          600: '#475569',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f1f5f9',
          50: '#f8fafc',
        },
        brand: {
          DEFAULT: '#0f766e',
          deep: '#0B4F4A',
          light: '#14B8A6',
          mist: '#5EEAD4',
          soft: '#EFFDF9',
          border: '#B9E9DF',
        },
        // Warm accent reserved for "live" and interactive moments
        signal: {
          DEFAULT: '#FF6B4A',
          soft: '#FFE3DA',
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)',
        card: '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.03)',
        'card-hover': '0 12px 30px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)',
        elevated: '0 20px 40px -8px rgba(15, 23, 42, 0.1)',
        brand: '0 4px 14px rgba(15, 118, 110, 0.25)',
        ink: '0 24px 60px -12px rgba(9,14,13,0.45)',
        glow: '0 0 0 1px rgba(94,234,212,0.25), 0 20px 60px -20px rgba(94,234,212,0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        marquee: 'marquee 28s linear infinite',
        'marquee-slow': 'marquee 48s linear infinite',
        fadeIn: 'fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
