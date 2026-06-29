/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core backgrounds — very deep warm-tinted black, NOT cold blue
        ink: {
          950: '#08070D',
          900: '#0D0B15',
          800: '#13101E',
          700: '#1A1628',
          600: '#221D33',
        },
        // Primary — Electric Violet
        violet: {
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          glow: '#9D6FFF',
        },
        // Accent — Warm Amber / Gold
        amber: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          glow: '#FFB830',
        },
        // Punch — Coral Rose
        rose: {
          400: '#FB7185',
          500: '#F43F5E',
          glow: '#FF4D6D',
        },
        // Mint — subtle success
        mint: {
          400: '#34D399',
          500: '#10B981',
          glow: '#00E5A0',
        },
      },
      fontFamily: {
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float':        'float 7s ease-in-out infinite',
        'orb-drift':    'orbDrift 12s ease-in-out infinite',
        'shimmer':      'shimmer 2.2s linear infinite',
        'border-chase': 'borderChase 3s linear infinite',
        'pulse-soft':   'pulseSoft 2.5s ease-in-out infinite',
        'scan-v':       'scanV 4s linear infinite',
        'fade-up':      'fadeUp 0.45s ease forwards',
        'spin-slow':    'spin 5s linear infinite',
        'blink':        'blink 1.1s step-end infinite',
        'data-flow':    'dataFlow 2s linear infinite',
      },
      keyframes: {
        float:       { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        orbDrift:    { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '33%': { transform: 'translate(30px,-20px) scale(1.05)' }, '66%': { transform: 'translate(-20px,10px) scale(0.97)' } },
        shimmer:     { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        borderChase: { '0%': { backgroundPosition: '0% 50%' }, '100%': { backgroundPosition: '200% 50%' } },
        pulseSoft:   { '0%,100%': { opacity: 0.5 }, '50%': { opacity: 1 } },
        scanV:       { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(120vh)' } },
        fadeUp:      { from: { opacity: 0, transform: 'translateY(18px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        blink:       { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        dataFlow:    { '0%': { backgroundPosition: '0 0' }, '100%': { backgroundPosition: '0 -40px' } },
      },
    },
  },
  plugins: [],
}
