export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#121210',
        charcoal: '#1B1A17',
        slatewarm: '#262420',
        gold: {
          300: '#E6CA89',
          400: '#D4B062',
          500: '#C8A45C',
          600: '#A68238',
          700: '#7D5E20',
        },
        parchment: '#F5F2EB',
        stonepaper: '#ECE7DC',
        pine: '#264336',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
