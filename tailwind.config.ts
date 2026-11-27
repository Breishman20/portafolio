import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101210',
        paper: '#f0eee7',
        acid: '#c4f269',
      },
      fontFamily: {
        sans: ['Inter', 'Aptos', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config