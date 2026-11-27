/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./context/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6A0030',
        secondary: '#F7961E',
        accent1: '#8A1A72',
        accent2: '#C63A87',
        background: '#FFFFFF',
        text: '#000000',
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        serif: ['Montserrat', 'sans-serif'],
        signature: ['Great Vibes', 'cursive'],
        poppins: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-100%, 0, 0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translate3d(0, 40px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        zoom: {
          '0%': { transform: 'scale(1) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1.05) translate3d(0,0,0)' }
        },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(0.95) translate3d(0,0,0)' },
          '100%': { opacity: '1', transform: 'scale(1) translate3d(0,0,0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        }
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'zoom': 'zoom 15s ease-in-out infinite alternate',
        'zoom-in': 'zoomIn 0.3s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      }
    },
  },
  plugins: [],
}
