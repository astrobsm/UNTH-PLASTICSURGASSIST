/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // The standalone `scale` property is the motion system's press feedback;
      // listing it here lets buttons with these utilities ease back too.
      transitionProperty: {
        DEFAULT: 'color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, scale',
        colors: 'color, background-color, border-color, text-decoration-color, fill, stroke, scale',
        transform: 'transform, scale',
      },
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#0E9F6E', // Main clinical green
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#DC2626', // Main alert red
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        clinical: {
          light: '#f8fafc',
          DEFAULT: '#64748b',
          dark: '#0f172a',
        },
        navy: {
          50: '#e7ecf3',
          100: '#c3cedf',
          200: '#9badc8',
          300: '#728cb0',
          400: '#54739e',
          500: '#365a8c',
          600: '#2f5284',
          700: '#1e3a5f',
          800: '#152a47',
          900: '#001f3f',
          950: '#001225',
        },
        sky: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        // The dashboard Consults button when new consults have arrived.
        'consult-blink': 'consult-blink 1.2s ease-in-out infinite',
      },
      keyframes: {
        'consult-blink': {
          '0%, 100%': { backgroundColor: '#fbbf24', boxShadow: '0 0 0 0 rgba(245, 158, 11, 0.7)' },
          '50%': { backgroundColor: '#fde68a', boxShadow: '0 0 0 8px rgba(245, 158, 11, 0)' },
        },
      }
    },
  },
  plugins: [],
}