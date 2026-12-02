/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F1E9',
        surface: '#FFFDF9',
        sand: '#E5DACB',
        'sand-light': '#EFE7DA',
        walnut: {
          DEFAULT: '#4A3222',
          dark: '#362317',
          light: '#F2EAE0',
        },
        cedar: {
          DEFAULT: '#8C5A3C',
          soft: '#B59268',
          light: '#F4ECE2',
        },
        charcoal: '#261C15',
        'warm-gray': '#6E5D50',
        italiana: {
          DEFAULT: '#7E2F26',
          dark: '#63231C',
          light: '#F6EAE7',
          soft: '#9C4238',
        },
        mexicana: {
          DEFAULT: '#2B4C3B',
          dark: '#1F382B',
          light: '#E9F0EC',
          soft: '#3D6852',
        },
        gold: {
          DEFAULT: '#B59268',
          light: '#F4ECE2',
          dark: '#8C5A3C',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 6px 24px -6px rgba(74, 50, 34, 0.10), 0 1px 3px rgba(38, 28, 21, 0.05)',
        card: '0 2px 12px -2px rgba(74, 50, 34, 0.06), 0 1px 2px rgba(38, 28, 21, 0.03)',
        elevated: '0 22px 50px -12px rgba(38, 28, 21, 0.18)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'badge-pop': {
          '0%': { transform: 'scale(0.85)' },
          '50%': { transform: 'scale(1.18)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slide-up 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'badge-pop': 'badge-pop 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
