/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        ocean: {
          950: '#040e18',
          900: '#071726',
          850: '#0b2135',
          800: '#0f2b44',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glass-light': '0 10px 36px -12px rgba(14, 116, 144, 0.14), 0 2px 10px -2px rgba(16, 185, 129, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
        'glass-dark': '0 16px 44px -14px rgba(2, 132, 199, 0.25), 0 2px 12px -2px rgba(16, 185, 129, 0.12), inset 0 1px 0 rgba(224, 242, 254, 0.2)',
      },
    },
  },
  plugins: [],
};
