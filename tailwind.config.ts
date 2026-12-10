import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0B',
        charcoal: '#1C1C1C',
        gold: { DEFAULT: '#DBB77E', deep: '#A8854A' },
        ivory: '#EDE6DA',
        soft: '#FAF8F5',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
        label: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { wordmark: '0.28em', label: '0.22em' },
    },
  },
  plugins: [],
};
export default config;
