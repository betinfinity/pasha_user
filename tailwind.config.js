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
      keyframes: { ticker: { to: { transform: 'translateX(-50%)' } } },
      animation: { ticker: 'ticker 30s linear infinite' },
      maxWidth: { site: 'var(--width)' },
      // Side columns grow with the screen: a sixth of the page. `notice` sits inside the main column.
      gridTemplateColumns: {
        sidebar: 'clamp(15rem, 16.7%, 20rem) minmax(0, 1fr)',
        notice: 'minmax(0, 1fr) clamp(15rem, 20.5%, 20rem)',
      },
    },
  },
  plugins: [],
};
