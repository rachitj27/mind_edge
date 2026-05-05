/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F1117',
        surface: '#1A1D27',
        elevated: '#252836',
        accent: '#3B82F6',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
