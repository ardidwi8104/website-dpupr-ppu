/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,jsx,mdx}',
  ],
  // Theme is swapped by toggling `.theme-dark` on the public layout wrapper.
  darkMode: ['class', '.theme-dark'],
  theme: {
    extend: {
      colors: {
        // Exact palette of the PUPR logo: navy #304070 and gold #F0D050.
        ink: {
          DEFAULT: '#304070',
          dark: '#1E2544',
          soft: '#4A5378',
          muted: '#666C82',
        },
        gold: {
          DEFAULT: '#F0D050',
          dark: '#D9B93C',
          ink: '#7A5E10',
          pale: '#FAF1CC',
        },
        paper: {
          DEFAULT: '#F7F5EF',
          deep: '#EFEBE0',
        },
        line: '#DCD7C9',
        'line-strong': '#C7C1AF',
        // Legacy aliases so existing screens follow the brand automatically.
        'dpupr-blue': '#304070',
        'dpupr-blue-dark': '#1E2544',
        'dpupr-yellow': '#F0D050',
        'dpupr-yellow-dark': '#D9B93C',
        // One navy ramp replaces Tailwind's default blue across the app.
        blue: {
          50: '#F2F3F8',
          100: '#E3E6EF',
          200: '#C8CEDF',
          300: '#A3ADC7',
          400: '#7683A6',
          500: '#55638B',
          600: '#404E78',
          700: '#304070',
          800: '#263359',
          900: '#1E2544',
        },
        // Warm neutral ramp tinted toward paper and ink.
        gray: {
          50: '#F8F7F3',
          100: '#F1EFE8',
          200: '#E6E2D7',
          300: '#D5D0C3',
          400: '#A8A395',
          500: '#7E7A6F',
          600: '#5C5850',
          700: '#403D37',
          800: '#2A2823',
          900: '#1B1A17',
        },
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        poppins: ['var(--font-plus-jakarta)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Cascadia Mono',
          'Segoe UI Mono',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
      transitionTimingFunction: {
        quiet: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        fadeInUp: 'fadeInUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
