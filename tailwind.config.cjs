module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0f172a',
        surface: '#020617',
        card: '#111827',
        primary: {
          DEFAULT: '#6366f1',
          700: '#4f46e5'
        },
        secondary: '#22c55e',
        text: {
          primary: '#e5e7eb',
          secondary: '#9ca3af'
        },
        divider: '#1f2933'
      }
    }
  },
  plugins: []
}
