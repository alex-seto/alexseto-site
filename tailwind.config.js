/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        phosphor: {
          DEFAULT: '#00ff41',
          dim: '#00b82e',
        },
        ink: {
          DEFAULT: '#050505',
          surface: '#0d0d0d',
          elevated: '#141414',
          border: '#1e1e1e',
        },
        ash: {
          DEFAULT: '#e0e0e0',
          dim: '#a0a0a0',
          muted: '#666666',
        },
      },
      fontFamily: {
        mono: ['var(--font-space-mono)', 'Courier New', 'monospace'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        blink:        'blink 1s step-end infinite',
        'pulse-slow': 'pulse 2.5s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
