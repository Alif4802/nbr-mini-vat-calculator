/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Ledger" palette — grounded in Bangladeshi cash-memo/challan paperwork
        // (bottle green + stamp red + ruled paper), not a generic dashboard theme.
        ledger: {
          green: '#0D5C3E',
          greenDark: '#093F2A',
          paper: '#EDEFE7',
          slate: '#7C8B83',
        },
        ink: '#1B1B18',
        stamp: '#B33A2E',
      },
      fontFamily: {
        // Zilla Slab was commissioned for a Bangladeshi newspaper and has real
        // Bengali-script support — a deliberate choice for eventual bn/en toggle,
        // not a default. IBM Plex Sans/Mono for body text and tabular figures.
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Zilla Slab"', 'ui-serif', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
