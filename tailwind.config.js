// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // enable class-based dark mode
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(250, 84%, 54%)', // Indigo-Violet
          50: 'hsl(250, 84%, 95%)',
          100: 'hsl(250, 84%, 90%)',
          200: 'hsl(250, 84%, 80%)',
          300: 'hsl(250, 84%, 70%)',
          400: 'hsl(250, 84%, 60%)',
          500: 'hsl(250, 84%, 50%)',
          600: 'hsl(250, 84%, 40%)',
          700: 'hsl(250, 84%, 30%)',
          800: 'hsl(250, 84%, 20%)',
          900: 'hsl(250, 84%, 10%)',
        },
        accent: {
          DEFAULT: 'hsl(320, 85%, 60%)', // Pink-Magenta
          50: 'hsl(320, 85%, 95%)',
          100: 'hsl(320, 85%, 90%)',
          200: 'hsl(320, 85%, 80%)',
          300: 'hsl(320, 85%, 70%)',
          400: 'hsl(320, 85%, 60%)',
          500: 'hsl(320, 85%, 50%)',
          600: 'hsl(320, 85%, 40%)',
          700: 'hsl(320, 85%, 30%)',
          800: 'hsl(320, 85%, 20%)',
          900: 'hsl(320, 85%, 10%)',
        },
        darkbg: {
          DEFAULT: '#090d16',
          deep: '#030509',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 8s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
