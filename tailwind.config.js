/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens backed by CSS variables so opacity modifiers
        // (e.g. text-fg/40, border-fg/10) keep working while the active
        // theme flips between .theme-dark (navy) and .theme-light.
        bg: 'rgb(var(--bg) / <alpha-value>)',
        'bg-soft': 'rgb(var(--bg-soft) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        // Static navy palette for charts and fixed elements.
        navy: {
          950: '#070b18',
          900: '#0a1024',
          800: '#111a33',
          700: '#1b2747',
          600: '#26365c',
        },
        primary: {
          DEFAULT: '#0a1024',
          foreground: '#ffffff',
        },
        paper: '#f5f6fb',
        'paper-soft': '#eaecf5',
        ink: '#0a1024',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
