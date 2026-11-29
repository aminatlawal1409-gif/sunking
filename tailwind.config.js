/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Sun King yellow supporting palette
          50:  '#FFFDE7',
          100: '#FFF9C4',
          200: '#FFF176',
          300: '#FFE135',
          400: '#F5C400',  // Sun King primary yellow
          500: '#DBA900',
          600: '#B8890A',
          700: '#936B00',
          800: '#704F00',
          900: '#4A3400',
        },
        solar: {
          yellow: '#F5C400',  // Sun King primary yellow
          amber:  '#FFD000',
          gold:   '#F5C400',
          glow:   '#FFE135',
          // kept for backwards compat — now maps to yellow
          orange: '#F5C400',
        },
        midnight: {
          900: '#0A0A0A',  // true black (Sun King dark)
          800: '#111111',
          700: '#1A1A1A',
          600: '#242424',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5', filter: 'blur(40px)' },
          '50%':       { opacity: '0.8', filter: 'blur(60px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'solar-gradient':    'linear-gradient(135deg, #F5C400 0%, #FFD000 100%)',
        'midnight-gradient': 'linear-gradient(180deg, #0A0A0A 0%, #111111 100%)',
      },
    },
  },
  plugins: [],
}
