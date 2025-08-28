/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './pages/**/*.{js,ts,jsx,tsx,mdx}',
      './components/**/*.{js,ts,jsx,tsx,mdx}',
      './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
      extend: {
        colors: {
          'benz': {
            'platinum': '#E5E4E2',
            'silver': '#C0C0C0',
            'charcoal': '#36454F',
            'gunmetal': '#2F4F4F',
            'slate': '#708090',
            'dark': '#1C1C1C',
            'accent': '#4A90E2',
          }
        },
        fontFamily: {
          'sans': ['Inter', 'ui-sans-serif', 'system-ui'],
        }
      },
    },
    plugins: [],
  }