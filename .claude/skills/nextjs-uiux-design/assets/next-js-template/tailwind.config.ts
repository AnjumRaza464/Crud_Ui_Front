import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './app/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#fff5f7',
          100: '#ffe0e9',
          200: '#ffc0d9',
          300: '#ff80b9',
          400: '#ff4097',
          500: '#ff0080',
          600: '#e6007a',
          700: '#cc0066',
          800: '#990052',
          900: '#660033',
        },
      },
      fontFamily: {
        base: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        mono: ['"Monaco"', '"Menlo"', '"Ubuntu Mono"', '"Courier New"', 'monospace'],
      },
      spacing: {
        128: '32rem',
        144: '36rem',
      },
      zIndex: {
        hide: '-1',
        docked: '10',
        dropdown: '1000',
        sticky: '1020',
        fixed: '1030',
        modal: '1040',
        popover: '1050',
        tooltip: '1060',
      },
    },
  },
  plugins: [],
};

export default config;
