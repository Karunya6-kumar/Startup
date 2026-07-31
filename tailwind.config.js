/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd3ff',
          300: '#8eb6ff',
          400: '#598dff',
          500: '#3366ff',
          600: '#1a47f5',
          700: '#1335e1',
          800: '#162db6',
          900: '#172c8f',
          950: '#0d1a52',
        },
        accent: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        ink: {
          50: '#f7f8fb',
          100: '#eef0f6',
          200: '#dcdfee',
          300: '#c1c5d8',
          400: '#9aa0bd',
          500: '#71789b',
          600: '#565d80',
          700: '#444a68',
          800: '#2f3450',
          900: '#1c2039',
          950: '#0c0f24',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 20% 0%, rgba(51,102,255,0.18), transparent 40%), radial-gradient(circle at 80% 10%, rgba(6,182,212,0.14), transparent 45%)',
        'mesh':
          'radial-gradient(at 0% 0%, rgba(51,102,255,0.25) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(6,182,212,0.18) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(51,102,255,0.12) 0px, transparent 50%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(12,15,36,0.18)',
        'glass-lg': '0 20px 60px -10px rgba(12,15,36,0.30)',
        glow: '0 0 40px -8px rgba(51,102,255,0.45)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
};
