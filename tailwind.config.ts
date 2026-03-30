import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#090912',
        surface: '#111120',
        card: '#18182C',
        'border-def': '#252540',
        'border-str': '#353560',
        violet: {
          DEFAULT: '#7C3AED',
          light: '#A78BFA',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space)', 'var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
