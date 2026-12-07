import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#f4f2ee',
        'paper-2': '#ece9e3',
        ink: '#0e0e0e',
        'ink-2': '#2a2927',
        mute: '#6e6a63',
        accent: '#ff4d1f',
        'accent-hover': '#ff6a3d',
      },
      fontFamily: {
        sans: ['var(--f)', 'system-ui', 'sans-serif'],
        mono: ['var(--fm)', 'ui-monospace', 'monospace'],
        display: ['var(--ah-display)', 'sans-serif'],
        panel: ['var(--ah-text)', 'var(--f)', 'sans-serif'],
        'panel-mono': ['var(--ah-mono)', 'var(--fm)', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
