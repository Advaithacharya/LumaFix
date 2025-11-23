module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 18px rgba(6,182,212,0.18), 0 0 32px rgba(79,70,229,0.12)',
      },
      colors: {
        primary: '#4f46e5',
        secondary: '#06b6d4',
        background: '#f8fafc',
      },
      backdropBlur: {
        xs: '4px',
      }
    },
  },
  plugins: [],
};
