import type { Config } from 'tailwindcss';

const poppins = ['var(--font-poppins)', 'system-ui', 'sans-serif'];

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
        sans: poppins,
        serif: poppins,
        label: poppins,
        script: ['var(--font-script)', 'cursive'],
      },
      letterSpacing: { wordmark: '0.26em', label: '0.18em' },
      keyframes: { pagein: { from: { opacity: '0' }, to: { opacity: '1' } } },
      animation: { 'page-in': 'pagein 0.6s ease-out both' },
    },
  },
  plugins: [],
};
export default config;
