/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F0',
        cream: '#F2EDE4',
        blush: '#DCA9A8',
        'blush-deep': '#B97B7A',
        sage: '#9BA88D',
        'sage-deep': '#6E7D60',
        charcoal: '#302B29',
        'charcoal-soft': '#5B534F',
        gold: '#C4A36A',
        'gold-light': '#E2CFA6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', '"Alex Brush"', 'cursive'],
        gujarati: ['"Noto Serif Gujarati"', '"Noto Sans Gujarati"', 'serif'],
      },
      backgroundImage: {
        'paper-grain':
          "radial-gradient(rgba(196, 163, 106, 0.06) 1px, transparent 0)",
      },
      boxShadow: {
        stationery: '0 24px 60px -24px rgba(48, 43, 41, 0.14)',
        envelope: '0 30px 70px -20px rgba(48, 43, 41, 0.22)',
        soft: '0 12px 32px -12px rgba(48, 43, 41, 0.08)',
      },
    },
  },
  plugins: [],
};
