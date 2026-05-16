/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#FBEAF0', 100: '#F4C0D1', 200: '#ED93B1',
          500: '#C0395A', 600: '#9B1A4B', 700: '#7A1035', 900: '#3C0518',
        },
        safe:    { 50: '#EAF3DE', 100: '#C0DD97', 500: '#3B6D11', 700: '#27500A' },
        caution: { 50: '#FAEEDA', 100: '#FAC775', 500: '#854F0B', 700: '#633806' },
        risky:   { 50: '#FCEBEB', 100: '#F7C1C1', 500: '#A32D2D', 700: '#791F1F' },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.07), 0 4px 16px rgba(0,0,0,0.05)',
        hero: '0 8px 40px rgba(155,26,75,0.18)',
      },
    },
  },
  plugins: [],
}
