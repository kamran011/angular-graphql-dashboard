const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // Slate + Indigo semantic aliases (Tailwind palettes)
        primary: colors.slate,
        accent: colors.indigo,
      },
    },
  },
  plugins: [],
};
