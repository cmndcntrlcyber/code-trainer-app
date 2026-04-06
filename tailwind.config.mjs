/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0f1117',
          card: '#161b27',
          border: '#1e2535',
        },
        accent: {
          DEFAULT: '#6366f1',
          dim: '#4338ca',
          glow: 'rgba(99,102,241,0.15)',
        },
        status: {
          complete: '#22c55e',
          progress: '#f59e0b',
          planned: '#64748b',
          ready: '#3b82f6',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
};
