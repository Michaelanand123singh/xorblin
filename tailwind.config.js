/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8eaf6',
          500: '#1a237e',
          600: '#1565c0',
          900: '#0d47a1'
        },
        secondary: {
          500: '#37474f',
          600: '#263238',
          700: '#1c2833'
        },
        accent: {
          500: '#2196f3',
          600: '#1976d2'
        },
        success: {
          500: '#00c853',
          600: '#00a944'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif']
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1400px',
        }
      }
    },
  },
  plugins: [],
}