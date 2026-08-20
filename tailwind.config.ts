import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        blue: {
          primary: '#2C6FBF',
          dark: '#1A4A8A',
          medium: '#2456A4',
          light: '#4A8FD4',
          pale: '#D6E4F5',
        },
        silver: {
          dark: '#A8B8CC',
          medium: '#C8D8E8',
          light: '#EEF2F7',
        },
        text: {
          primary: '#1A1A2E',
          secondary: '#4A5568',
          muted: '#718096',
        },
        status: {
          success: '#2D7D46',
          warning: '#D4820A',
          error: '#C53030',
          info: '#2C6FBF',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        legal: ['var(--font-legal)', 'serif'],
      },
      fontSize: {
        hero: ['3.5rem', { lineHeight: '1.1', fontWeight: '800' }],
        h1: ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        h2: ['2rem', { lineHeight: '1.25', fontWeight: '600' }],
        h3: ['1.5rem', { lineHeight: '1.3', fontWeight: '500' }],
        h4: ['1.25rem', { lineHeight: '1.4', fontWeight: '500' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
        body: ['1rem', { lineHeight: '1.7', fontWeight: '400' }],
        sm: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        legal: ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],
      },
      boxShadow: {
        card: '0 2px 16px rgba(44, 111, 191, 0.08)',
        'card-hover': '0 8px 32px rgba(44, 111, 191, 0.18)',
        blue: '0 4px 20px rgba(44, 111, 191, 0.25)',
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
    },
  },
  plugins: [],
}
export default config
