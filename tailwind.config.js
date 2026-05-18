/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          50:  '#f0f6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#1d4ed8',
          700: '#1e40af',
          800: '#1e3a8a',
          900: '#172554'
        },
        ink: {
          900: '#0a1424',
          800: '#0f1c33',
          700: '#1c2b45',
          500: '#5a6b85',
          400: '#7e8ba5',
          300: '#aab4c8',
          200: '#d4dae6',
          100: '#eef1f7',
          50:  '#f7f9fc'
        }
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.025em'
      },
      boxShadow: {
        'card': '0 1px 2px rgba(15, 28, 51, 0.04), 0 8px 24px rgba(15, 28, 51, 0.06)',
        'card-lg': '0 1px 2px rgba(15, 28, 51, 0.04), 0 20px 60px rgba(15, 28, 51, 0.12)'
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}
