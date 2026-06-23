import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#E0B23A',
          dark: '#B8860B',
          light: '#F0C96A',
        },
        brand: {
          black: '#0a0a0a',
          dark: '#111111',
          card: '#161616',
        },
      },
      fontFamily: {
        display: ['Impact', 'Arial Black', 'sans-serif'],
        body: ['system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E0B23A 0%, #F5D06E 40%, #B8860B 100%)',
        'chrome-gradient': 'linear-gradient(180deg, #e8e8e8 0%, #ffffff 30%, #c0c0c0 60%, #a0a0a0 100%)',
        'hero-gradient': 'radial-gradient(ellipse at center top, #1a1200 0%, #0a0a0a 60%)',
      },
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px #E0B23A, 0 0 20px #E0B23A' },
          '100%': { textShadow: '0 0 20px #E0B23A, 0 0 40px #E0B23A, 0 0 60px #B8860B' },
        },
      },
    },
  },
  plugins: [],
}

export default config
