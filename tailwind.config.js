/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bw-green': '#5DB82A',
        'bw-dark': '#1F4A0A',
        'bw-light': '#8FD45A',
        'bw-bg': '#F2FAE6',
        'bw-orange': '#F5A623',
        'bw-text': '#1A1A1A',
        'bw-mid': '#555555',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
