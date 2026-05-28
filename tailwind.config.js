/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        'sk-black':    '#0c0c0c',
        'sk-black2':   '#161616',
        'sk-black3':   '#1e1e1e',
        'sk-white':    '#ffffff',
        'sk-off':      '#f5f3ef',
        'sk-lighter':  '#f0ede8',
        'sk-light':    '#e8e5e0',
        'sk-border':   '#e0ddd8',
        'sk-border-d': '#2a2a2a',
        'sk-mid':      '#8a8580',
      },
      letterSpacing: {
        section: '0.22em',
        nav: '0.14em',
      },
    },
  },
  plugins: [],
}
