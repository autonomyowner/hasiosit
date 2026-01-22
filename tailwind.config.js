/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D7A5F',
          50: '#E6F7F3',
          100: '#CCF0E7',
          200: '#99E1CF',
          300: '#66D2B7',
          400: '#33C39F',
          500: '#0D7A5F',
          600: '#0A614C',
          700: '#084939',
          800: '#053026',
          900: '#031813',
        },
        sand: {
          DEFAULT: '#FAF7F2',
          50: '#FFFFFF',
          100: '#FAF7F2',
          200: '#F5EFE5',
          300: '#F0E7D8',
          400: '#EBDFCB',
          500: '#E6D7BE',
          600: '#D4BC97',
          700: '#C2A170',
          800: '#A17D4D',
          900: '#705733',
        },
        gold: {
          DEFAULT: '#D4AF37',
          50: '#F9F5E8',
          100: '#F3EBD1',
          200: '#E7D7A3',
          300: '#DBC375',
          400: '#CFAF47',
          500: '#D4AF37',
          600: '#AA8C2C',
          700: '#7F6921',
          800: '#554616',
          900: '#2A230B',
        },
        terracotta: {
          DEFAULT: '#E07856',
          50: '#FCF3F0',
          100: '#F9E7E1',
          200: '#F3CFC3',
          300: '#EDB7A5',
          400: '#E79F87',
          500: '#E07856',
          600: '#C85A35',
          700: '#984428',
          800: '#682E1B',
          900: '#38190E',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'Amiri', 'serif'],
        'heading': ['Crimson Pro', 'Amiri', 'serif'],
        'body': ['Plus Jakarta Sans', 'Cairo', 'sans-serif'],
        'arabic': ['Amiri', 'Cairo', 'serif'],
      },
      backgroundImage: {
        'geometric-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230D7A5F' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'sand-texture': "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.7s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

