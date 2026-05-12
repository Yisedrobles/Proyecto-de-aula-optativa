module.exports = {
  content: [
    "./html/**/*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'],
      },
      colors: {
        // SportRent Theme: Black + Electric Yellow
        'sr-dark': '#0a0a0a',
        'sr-card': '#141414',
        'sr-card-hover': '#1a1a1a',
        'sr-accent': '#FFE600',
        'sr-accent-glow': 'rgba(255, 230, 0, 0.4)',
        'sr-accent-dim': 'rgba(255, 230, 0, 0.1)',
        'sr-text': '#ffffff',
        'sr-muted': '#999999',
        'sr-border': '#222222',
        'sr-border-light': '#333333',
        'sr-success': '#10B981',
        'sr-warning': '#F59E0B',
        'sr-danger': '#EF4444',
      },
      backgroundColor: {
        dark: '#0a0a0a',
        card: '#141414',
      }
    },
  },
  plugins: [],
}
