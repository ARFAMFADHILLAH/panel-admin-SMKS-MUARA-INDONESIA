/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B2545',
          800: '#134074',
          700: '#1d5498',
        },
        gold: {
          500: '#EE9B00',
          600: '#ca8300',
        }
      },
    },
  },
  plugins: [],
}
