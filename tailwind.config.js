/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Palette is sampled from the Housebroken cover and the Rexie Books logo.
      colors: {
        paper: '#F9F9F2',
        'paper-dim': '#EFEEE3',
        ink: '#15171C',
        'ink-soft': '#4D515C',
        cover: '#24449A',
        'cover-deep': '#1A3275',
        tan: '#C9B98B',
        stamp: '#BF2A2F',
        monitor: '#0B0D0C',
        pulse: '#6FCF7C',
      },
      fontFamily: {
        display: ['"Courier Prime"', '"Courier New"', 'Courier', 'monospace'],
        label: ['Oswald', '"Arial Narrow"', 'Impact', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
