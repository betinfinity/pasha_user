// Colour values live in src/styles/globals.css (light and dark). Names here become classes: bg-brand, text-ink-soft...
const color = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const names = [
  'brand',
  'brand-hover',
  'on-brand',
  'accent',
  'accent-hover',
  'on-accent',
  'page',
  'surface',
  'sunk',
  'ink',
  'ink-soft',
  'line',
  'control',
  'board',
  'board-deep',
  'board-ink',
  'board-soft',
  'link',
  'error',
  'success',
];

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(names.map((name) => [name, color(name)])),
      fontFamily: { sans: 'var(--font)' },
      borderRadius: { control: 'var(--r-control)', panel: 'var(--r-panel)' },
      maxWidth: { site: 'var(--width)' },
    },
  },
  plugins: [],
};
