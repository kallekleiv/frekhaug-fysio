/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // The clinic's entrance door. Small accent only.
        door: { DEFAULT: '#b91c1c', dark: '#991b1b' },
      },
    },
  },
  plugins: [],
}
