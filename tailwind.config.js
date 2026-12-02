/** @type {import('tailwindcss').Config} */
module.exports = {
  // data/i18n holds translated strings that carry a few utility classes (e.g. whitespace-nowrap)
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,json}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      colors: {
        brand: { cyan: '#22d3ee', blue: '#3b82f6', violet: '#a78bfa', emerald: '#34d399', dark: '#05070d' },
      },
    },
  },
};
