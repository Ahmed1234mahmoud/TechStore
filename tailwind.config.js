/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        'midnight': '#0f172a',
        'gradient-start': '#2563eb',
        'gradient-end': '#4f46e5',
        'glow-blue': 'rgba(59, 130, 246, 0.2)',
        'glass': 'rgba(255, 255, 255, 0.1)',
        'slate-dark': '#475569',
        'slate-light': '#e2e8f0',
      },
      backdropBlur: {
        xs: '4px',
      }
    },
  },
  plugins: [],
}
