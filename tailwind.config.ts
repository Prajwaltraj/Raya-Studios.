import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#4B5A50',
          50: '#F4F6F4',
          100: '#E6EAE7',
          200: '#CAD3CD',
          300: '#AAB8AE',
          400: '#75887B',
          500: '#4B5A50', // Primary Dark
          600: '#3D4941',
          700: '#323C36',
          800: '#262D28',
          900: '#1B201D',
          950: '#111412',
        },
        ivory: {
          DEFAULT: '#F1EEE3', // Warm Ivory Background
          50: '#FBF9F4',
          100: '#FAF8F2',
          200: '#F5F2E8',
          300: '#F1EEE3',
          400: '#E6E1D1',
          500: '#DDD6C3',
          600: '#C8BEA3',
          700: '#A4997E',
          800: '#7B715C',
          900: '#524B3D',
        },
        vermilion: {
          DEFAULT: '#F20B0B', // Vibrant Vermilion Accent
          hover: '#D60A0A',
          dark: '#B00808',
          light: '#FF4D4D',
          subtle: 'rgba(242, 11, 11, 0.08)',
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      animation: {
        'marquee-slow': 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      boxShadow: {
        'film': '0 20px 40px -15px rgba(43, 53, 47, 0.35)',
        'card': '0 4px 24px -2px rgba(75, 90, 80, 0.08)',
        'elevated': '0 25px 50px -12px rgba(43, 53, 47, 0.25)',
      },
    },
  },
  plugins: [],
}

export default config
