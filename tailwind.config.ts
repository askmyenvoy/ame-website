import type { Config } from "tailwindcss";

const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        action: {
          primary: '#4B3FBF',
          hover: '#3C3198',
        },
        night: {
          950: '#0F0C2E',
          900: '#17123F',
          800: '#2B2469',
          700: '#3B3195',
        },
        gold: {
          300: '#E9C84A',
          500: '#C8A00A',
          700: '#8A6E00',
        },
        live: {
          400: '#53D874',
          700: '#1E7A3C',
        },
        glow: '#7B70F0',
        'on-dark': {
          DEFAULT: '#FFFFFF',
          muted: '#C9C5EC',
          faint: '#948FBF',
        },
        'link-dark': '#A59DFF',
        ink: {
          primary: '#292363',
        },
        copy: {
          primary: '#50576A',
          muted: '#50576A',
          inverse: '#FFFFFF',
        },
        surface: {
          base: '#FFFFFF',
          soft: '#F7F6FC',
        },
        line: {
          default: '#E4E2EF',
        },
        emphasis: {
          primary: '#C8A00A',
        },
        gray: {
          50: '#F7F6FC',
          200: '#E4E2EF',
          300: '#E4E2EF',
          500: '#50576A',
          600: '#50576A',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Montserrat', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        'container': '1280px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} satisfies Config;

export default config; 