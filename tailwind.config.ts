import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Assistant"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#1D4ED8',
          secondary: '#9333EA',
          accent: '#F59E0B',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};

export default config;
