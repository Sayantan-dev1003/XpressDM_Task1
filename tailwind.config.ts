import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-nacelle)', 'sans-serif'],
        nacelle: ['var(--font-nacelle)', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#FF5F2D',
          purple: '#BF35FF',
          pink: '#E8358A',
        },
        dark: {
          DEFAULT: '#060B13',
          secondary: '#0E0017',
          territory: '#1E1E1E',
          card: '#110818',
          cardBorder: '#2a1a30',
        },
        grey: {
          light: '#E1E1E1',
          medium: '#9ca3af',
          muted: '#6b7280',
        },
        badge: '#FFE6E1',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #FF5F2D 0%, #E8358A 50%, #BF35FF 100%)',
        'dark-radial': 'radial-gradient(ellipse at top, #1a0a1e 0%, #060B13 60%)',
        'card-gradient': 'linear-gradient(145deg, #1a0d22 0%, #0d0614 100%)',
        'pro-card-gradient': 'linear-gradient(145deg, #2d1020 0%, #1a0818 100%)',
      },
      fontSize: {
        '6xl': ['72px', { lineHeight: '80px', letterSpacing: '-0.045em' }],
        '5xl': ['60px', { lineHeight: '72px', letterSpacing: '-0.045em' }],
        '4xl': ['48px', { lineHeight: '56px', letterSpacing: '-0.045em' }],
        '3xl': ['40px', { lineHeight: '52px', letterSpacing: '-0.045em' }],
        '2xl': ['30px', { lineHeight: '40px', letterSpacing: '-0.02em' }],
        'xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }],
        'lg': ['20px', { lineHeight: '28px', letterSpacing: '0' }],
        'base': ['16px', { lineHeight: '24px', letterSpacing: '0' }],
        'sm': ['14px', { lineHeight: '20px', letterSpacing: '0' }],
        'xs': ['12px', { lineHeight: '18px', letterSpacing: '0' }],
      },
      spacing: {
        '18': '72px',
        '30': '120px',
      },
      borderRadius: {
        'pill': '9999px',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(191, 53, 255, 0.15)',
        'glow-orange': '0 0 30px rgba(255, 95, 45, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'pro-card': '0 0 0 1px rgba(232, 53, 138, 0.5), 0 8px 32px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}

export default config