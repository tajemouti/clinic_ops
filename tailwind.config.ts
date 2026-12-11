import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F8FAFC',
        hairline: '#E2E8F0',
        ink: '#0F172A',
        ops: {
          DEFAULT: '#4338CA',
          bright: '#4F46E5',
          luminous: '#818CF8',
          tint: '#EEF2FF',
        },
        obsidian: {
          canvas: '#090D16',
          surface: '#111827',
          border: '#1F2937',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'var(--font-cairo)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-cairo)', 'var(--font-jakarta)', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
