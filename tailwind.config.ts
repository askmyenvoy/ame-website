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
          800: '#2B2469',
          700: '#3B3195',
          card: '#29216B',
        },
        'on-dark': {
          DEFAULT: '#FFFFFF',
          body: '#EFEFEF',
          muted: '#D9D9D9',
        },
        accent: {
          lavender: '#A49DEA',
          green: '#53D874',
          sky: '#9CDBFE',
          'sky-soft': '#C9DAF8',
        },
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
      backgroundImage: {
        night: 'linear-gradient(225deg, theme("colors.night.800"), theme("colors.night.700"), theme("colors.night.800"))',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} satisfies Config;

export default config; 