// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(230, 75%, 55%)',
          50:  'hsl(230, 75%, 96%)',
          100: 'hsl(230, 75%, 92%)',
          200: 'hsl(230, 75%, 82%)',
          300: 'hsl(230, 75%, 70%)',
          400: 'hsl(230, 75%, 62%)',
          500: 'hsl(230, 75%, 55%)',
          600: 'hsl(230, 75%, 45%)',
          700: 'hsl(230, 75%, 35%)',
          800: 'hsl(230, 75%, 25%)',
          900: 'hsl(230, 75%, 15%)',
        },
        accent: {
          DEFAULT: 'hsl(195, 90%, 50%)',
          50:  'hsl(195, 90%, 96%)',
          100: 'hsl(195, 90%, 90%)',
          200: 'hsl(195, 90%, 80%)',
          300: 'hsl(195, 90%, 68%)',
          400: 'hsl(195, 90%, 58%)',
          500: 'hsl(195, 90%, 50%)',
          600: 'hsl(195, 90%, 40%)',
          700: 'hsl(195, 90%, 30%)',
          800: 'hsl(195, 90%, 20%)',
          900: 'hsl(195, 90%, 10%)',
        },
        navy: {
          DEFAULT: '#060c1a',
          800: '#0b1225',
          700: '#0f1a35',
          600: '#162040',
          500: '#1e2d52',
        },
      },
      fontFamily: {
        sans:    ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow':   'float 6s ease-in-out infinite',
        'pulse-slow':   'pulse-slow 8s ease-in-out infinite',
        'marquee':      'marquee 28s linear infinite',
        'fade-up':      'fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) both',
        'ping-slow':    'ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-14px) rotate(2deg)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.18', transform: 'scale(1)' },
          '50%':      { opacity: '0.32', transform: 'scale(1.08)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'ping-slow': {
          '75%, 100%': { transform: 'scale(1.8)', opacity: '0' },
        },
      },
      backgroundImage: {
        'gradient-brand':  'linear-gradient(135deg, hsl(230, 75%, 55%) 0%, hsl(195, 90%, 50%) 100%)',
        'gradient-navy':   'linear-gradient(135deg, #060c1a 0%, #0f1a35 100%)',
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-from) 0%, var(--tw-gradient-to) 100%)',
      },
      boxShadow: {
        'brand-sm':  '0 4px 14px -4px rgba(60, 100, 220, 0.35)',
        'brand-md':  '0 8px 24px -6px rgba(60, 100, 220, 0.4)',
        'brand-lg':  '0 16px 40px -10px rgba(60, 100, 220, 0.45)',
        'brand-xl':  '0 24px 60px -14px rgba(60, 100, 220, 0.5)',
      },
    },
  },
  plugins: [],
};
