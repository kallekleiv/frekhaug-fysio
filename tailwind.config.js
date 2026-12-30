/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree Variable', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#20302a',
        // Built around the green in the clinic's logo.
        brand: {
          pale: '#e9f4ed',
          light: '#cdead7',
          logo: '#43a06a', // decoration only, too light for text on white
          link: '#1a6b49',
          deep: '#123f33',
        },
      },
    },
  },
  plugins: [],
}
