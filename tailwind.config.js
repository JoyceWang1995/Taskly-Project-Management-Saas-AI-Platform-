/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  safelist: [
    'bg-purple-500',
    'bg-blue-500',
    'bg-emerald-500',
    'bg-lime-400',
    'bg-orange-400',
  ],
  theme: {
    extend: {
      fontFamily: {
        'lufga': ['Lufga', 'sans-serif'],
      },
      colors: {
        primary: {
          blue: 'rgba(43, 101, 246, 0.80)',
          dark: '#232323',
        },
        lime: '#E7FF66',
        status: {
          red: '#FF4444',
          orange: '#FF8800',
          green: '#00FF00',
          blue: '#4169E1',
          purple: '#9932CC',
        }
      },
      backdropBlur: {
        xs: '2px',
        sm: '5px',
      }
    },
  },
  plugins: [],
}
