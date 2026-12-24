/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sand: {
          50: 'rgb(var(--color-sand-50) / <alpha-value>)',
          100: 'rgb(var(--color-sand-100) / <alpha-value>)',
          200: 'rgb(var(--color-sand-200) / <alpha-value>)',
          300: 'rgb(var(--color-sand-300) / <alpha-value>)',
          400: 'rgb(var(--color-sand-400) / <alpha-value>)',
        },
        paper: {
          50: 'rgb(var(--color-paper-50) / <alpha-value>)',
          100: 'rgb(var(--color-paper-100) / <alpha-value>)',
          200: 'rgb(var(--color-paper-200) / <alpha-value>)',
          300: 'rgb(var(--color-paper-300) / <alpha-value>)',
          400: 'rgb(var(--color-paper-400) / <alpha-value>)',
          500: 'rgb(var(--color-paper-500) / <alpha-value>)',
        },
        brass: {
          50: 'rgb(var(--color-brass-50) / <alpha-value>)',
          100: 'rgb(var(--color-brass-100) / <alpha-value>)',
          200: 'rgb(var(--color-brass-200) / <alpha-value>)',
          300: 'rgb(var(--color-brass-300) / <alpha-value>)',
          400: 'rgb(var(--color-brass-400) / <alpha-value>)',
          500: 'rgb(var(--color-brass-500) / <alpha-value>)',
          600: 'rgb(var(--color-brass-600) / <alpha-value>)',
        },
        signal: {
          50: 'rgb(var(--color-signal-50) / <alpha-value>)',
          400: 'rgb(var(--color-signal-400) / <alpha-value>)',
          500: 'rgb(var(--color-signal-500) / <alpha-value>)',
        },
        olive: {
          50: 'rgb(var(--color-olive-50) / <alpha-value>)',
          100: 'rgb(var(--color-olive-100) / <alpha-value>)',
          200: 'rgb(var(--color-olive-200) / <alpha-value>)',
          300: 'rgb(var(--color-olive-300) / <alpha-value>)',
          400: 'rgb(var(--color-olive-400) / <alpha-value>)',
          500: 'rgb(var(--color-olive-500) / <alpha-value>)',
          600: 'rgb(var(--color-olive-600) / <alpha-value>)',
          700: 'rgb(var(--color-olive-700) / <alpha-value>)',
          800: 'rgb(var(--color-olive-800) / <alpha-value>)',
          900: 'rgb(var(--color-olive-900) / <alpha-value>)',
          950: 'rgb(var(--color-olive-950) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
          faint: 'rgb(var(--color-ink-faint) / <alpha-value>)',
          light: 'rgb(var(--color-ink-light) / <alpha-value>)',
        },
        stamp: {
          50: 'rgb(var(--color-stamp-50) / <alpha-value>)',
          100: 'rgb(var(--color-stamp-100) / <alpha-value>)',
          500: 'rgb(var(--color-stamp-500) / <alpha-value>)',
          600: 'rgb(var(--color-stamp-600) / <alpha-value>)',
          700: 'rgb(var(--color-stamp-700) / <alpha-value>)',
          800: 'rgb(var(--color-stamp-800) / <alpha-value>)',
          accent: 'rgb(var(--color-stamp-accent) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Chakra Petch"', '"Public Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        tactical: 'var(--shadow-tactical)',
        'tactical-lg': 'var(--shadow-tactical-lg)',
        'stamp-action': 'var(--shadow-action)',
      },
    },
  },
  plugins: [],
};
