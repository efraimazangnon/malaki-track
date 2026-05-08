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
        brand: {
          50:  '#fff8ed',
          100: '#fef0d3',
          200: '#fcdca5',
          300: '#fac16d',
          400: '#f79d32',
          500: '#f57d0a',
          600: '#e66205',
          700: '#bf4907',
          800: '#98390d',
          900: '#7b300e',
          950: '#431604',
        },
        amber: {
          DEFAULT: '#f79d32',
          glow: 'rgba(247,157,50,0.25)',
          dim:  'rgba(247,157,50,0.10)',
        },
        dark: {
          bg:   '#0c0a07',
          bg2:  '#111009',
          bg3:  '#17140c',
          card: '#1e1a10',
          card2:'#252019',
        },
      },
      fontFamily: {
        display: ['var(--font-clash)', 'sans-serif'],
        body:    ['var(--font-satoshi)', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease both',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float':      'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
