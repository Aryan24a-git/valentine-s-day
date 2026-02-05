/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kawaii: {
          pink: '#FFB3D9',
          darkpink: '#FF69B4',
          red: '#FF6B9D',
          lightpink: '#FFE5F0',
          purple: '#E6B3FF',
          peach: '#FFCCCC',
        },
        valentine: {
          red: '#FF1744',
          rose: '#FF4081',
          blush: '#FFC1CC',
        }
      },
      fontFamily: {
        dancing: ['"Dancing Script"', 'cursive'],
        quicksand: ['"Quicksand"', 'sans-serif'],
      },
      borderRadius: {
        'kawaii': '2rem',
        'super': '3rem',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'pulse-heart': 'pulse-heart 1s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.2)' },
        },
        'pulse-heart': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
