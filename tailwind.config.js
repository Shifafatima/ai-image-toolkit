/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Charter', 'Georgia', 'Cambria', 'serif'],
      },
      colors: {
        brand: {
          50: '#effaf5',
          100: '#d8f1e6',
          200: '#b2e2cf',
          300: '#7fcbb0',
          400: '#4aac8d',
          500: '#2a8f72',
          600: '#1d735c',
          700: '#195c4b',
          800: '#174a3e',
          900: '#143d34',
        },
        accent: {
          400: '#f2b54a',
          500: '#e0962a',
          600: '#bd7618',
        },
      },
      boxShadow: {
        // Kept under the old names so existing classes still work: plain, soft shadows now.
        glow: '0 1px 2px rgba(15, 23, 42, 0.06), 0 6px 16px -8px rgba(15, 23, 42, 0.18)',
        'glow-cyan': '0 0 0 1px rgba(255, 255, 255, 0.6)',
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'none',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};
