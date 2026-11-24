/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F5EF',
        surface: '#FFFFFF',
        primary: {
          DEFAULT: '#526B4F',
          dark: '#293B2B',
          light: '#E8EDE3',
          hover: '#435741'
        },
        darkGreen: '#293B2B',
        accent: {
          DEFAULT: '#D27A42',
          hover: '#BF6B35',
          light: '#F8EDE5'
        },
        paleGreen: '#E8EDE3',
        text: {
          DEFAULT: '#272923',
          muted: '#77786F',
          light: '#A3A49C'
        },
        border: {
          DEFAULT: '#E8E5DD',
          dark: '#D5D1C6'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(39, 41, 35, 0.05)',
        'soft-lg': '0 10px 30px -4px rgba(39, 41, 35, 0.08)',
        'lift': '0 12px 28px -4px rgba(41, 59, 43, 0.12)',
      },
      borderRadius: {
        'editorial': '16px',
      }
    },
  },
  plugins: [],
}
