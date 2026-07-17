/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#D4AF37',
          600: '#B8960C',
          700: '#92740A',
          800: '#6B5408',
          900: '#3D2F04',
        },
        teal: {
          400: '#2ADFCC',
          500: '#1FC8B8',
          600: '#17A89A',
        },
        egypt: {
          dark:    '#0A0A0F',
          darker:  '#050508',
          navy:    '#0D1B3E',
          royal:   '#1A237E',
          sand:    '#C9A84C',
          copper:  '#B87333',
          papyrus: '#F5E6C8',
        },
      },
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        heading: ['"Cinzel"', 'serif'],
        body:    ['"Inter"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient':    'linear-gradient(135deg, #D4AF37 0%, #F5D060 50%, #D4AF37 100%)',
        'egypt-gradient':   'linear-gradient(180deg, #0A0A0F 0%, #0D1B3E 100%)',
        'hero-gradient':    'radial-gradient(ellipse at center, #1A237E 0%, #0A0A0F 70%)',
        'card-gradient':    'linear-gradient(145deg, rgba(212,175,55,0.05) 0%, rgba(26,35,126,0.1) 100%)',
        'glow-gold':        'radial-gradient(circle, rgba(212,175,55,0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        'gold':      '0 0 20px rgba(212,175,55,0.3), 0 0 60px rgba(212,175,55,0.1)',
        'gold-lg':   '0 0 40px rgba(212,175,55,0.4), 0 0 120px rgba(212,175,55,0.15)',
        'teal':      '0 0 20px rgba(42,223,204,0.3)',
        'inner-gold':'inset 0 0 30px rgba(212,175,55,0.1)',
        'card':      '0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.1)',
        'card-hover':'0 8px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.3), 0 0 30px rgba(212,175,55,0.15)',
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'pulse-gold':   'pulse-gold 2s ease-in-out infinite',
        'shimmer':      'shimmer 2s linear infinite',
        'spin-slow':    'spin 8s linear infinite',
        'bounce-slow':  'bounce 3s ease-in-out infinite',
        'glow':         'glow 2s ease-in-out infinite alternate',
        'sand-fall':    'sand-fall 3s ease-in-out infinite',
        'hieroglyph':   'hieroglyph 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,175,55,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(212,175,55,0.7)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          from: { textShadow: '0 0 10px rgba(212,175,55,0.5)' },
          to:   { textShadow: '0 0 20px rgba(212,175,55,0.9), 0 0 40px rgba(212,175,55,0.5)' },
        },
        'sand-fall': {
          '0%':   { transform: 'translateY(-10px)', opacity: 0 },
          '50%':  { opacity: 1 },
          '100%': { transform: 'translateY(10px)', opacity: 0 },
        },
        hieroglyph: {
          '0%, 100%': { opacity: 0.3, transform: 'scale(1)' },
          '50%':      { opacity: 0.7, transform: 'scale(1.05)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
};
