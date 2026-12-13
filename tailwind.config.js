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
        // PUPR Navy Blue primary (#2D3E6E) and dark variant (#1E2B4D).
        pupr: {
          navy: '#2D3E6E',
          'navy-dark': '#1E2B4D',
        },
        // PUPR Golden Yellow accent (#FBC02D) and hover variant (#E5A910).
        gold: {
          DEFAULT: '#FBC02D',
          hover: '#E5A910',
          ink: '#2D3E6E',
        },
        // Neutral text and backgrounds.
        neutral: {
          text: '#111827',
          muted: '#4B5563',
          bg: '#FFFFFF',
          surface: '#F8FAFC',
          border: '#E2E8F0',
        },
        // Legacy aliases kept for backward compatibility.
        ink: {
          DEFAULT: '#2D3E6E',
          dark: '#1E2B4D',
          soft: '#4B5563',
          muted: '#6B7280',
        },
        'dpupr-blue': '#2D3E6E',
        'dpupr-blue-dark': '#1E2B4D',
        'dpupr-yellow': '#FBC02D',
        'dpupr-yellow-hover': '#E5A910',
        paper: {
          DEFAULT: '#FFFFFF',
          deep: '#F8FAFC',
        },
        line: '#E2E8F0',
        'line-strong': '#CBD5E1',
        blue: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#2D3E6E',
          800: '#1E2B4D',
          900: '#1E2B4D',
        },
        gray: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#4B5563',
          700: '#334155',
          800: '#1E293B',
          900: '#111827',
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
