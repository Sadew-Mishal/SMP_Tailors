export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#111827',
        wine: '#7f1d1d',
        cream: '#f8f1e7',
        gold: '#b8892f',
        ink: '#161616',
        teal: '#315b56',
        rose: '#9f2f45',
        pearl: '#efe4d4',
        charcoal: '#1f2328'
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 18px 50px rgba(17, 24, 39, 0.16)',
        glow: '0 18px 55px rgba(184, 137, 47, 0.25)'
      }
    },
  },
  plugins: [],
};