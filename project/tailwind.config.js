/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#4F46E5',    // Indigo
          purple: '#8B5CF6',  // Violet
          lavender: '#A78BFA', // Light purple
          glass: 'rgba(255, 255, 255, 0.1)' // Glassy effect
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.15)',
          medium: 'rgba(255, 255, 255, 0.25)',
          dark: 'rgba(0, 0, 0, 0.1)'
        }
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px'
      }
    },
  },
  plugins: [],
};
