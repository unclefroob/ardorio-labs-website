/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-display)'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      // Defaults live in index.css. The public site swaps them for its dark palette (site.css).
      colors: {
        cream: {
          50: 'rgb(var(--cream-50) / <alpha-value>)',
          100: 'rgb(var(--cream-100) / <alpha-value>)',
          200: 'rgb(var(--cream-200) / <alpha-value>)',
          300: 'rgb(var(--cream-300) / <alpha-value>)',
          400: 'rgb(var(--cream-400) / <alpha-value>)',
        },
        stone: {
          950: 'rgb(var(--stone-950) / <alpha-value>)',
          900: 'rgb(var(--stone-900) / <alpha-value>)',
          800: 'rgb(var(--stone-800) / <alpha-value>)',
          700: 'rgb(var(--stone-700) / <alpha-value>)',
          600: 'rgb(var(--stone-600) / <alpha-value>)',
          500: 'rgb(var(--stone-500) / <alpha-value>)',
          400: 'rgb(var(--stone-400) / <alpha-value>)',
          300: 'rgb(var(--stone-300) / <alpha-value>)',
        },
        ink: 'rgb(var(--ink) / <alpha-value>)',
      },
    },
  },
  plugins: [],
}
