/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00ffcc',
          dark: '#00ccaa',
          light: '#33ffdd',
          glow: 'rgba(0, 255, 204, 0.15)',
        },
        darkBg: {
          DEFAULT: '#0b132b',
          card: 'rgba(28, 37, 65, 0.5)',
          border: 'rgba(255, 255, 255, 0.08)',
          text: '#ffffff',
          subtext: '#a0aec0',
        },
        lightBg: {
          DEFAULT: '#f4f7f6',
          card: 'rgba(255, 255, 255, 0.75)',
          border: 'rgba(0, 0, 0, 0.08)',
          text: '#1c2541',
          subtext: '#4a5568',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glow': '0 0 15px rgba(0, 255, 204, 0.4)',
      },
      backdropBlur: {
        glass: '12px',
      }
    },
  },
  plugins: [],
}
