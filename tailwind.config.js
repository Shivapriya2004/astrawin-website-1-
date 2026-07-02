/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { light: '#FFFFFF', gray: '#F8FAFC', beige: '#F5F5DC' },
        accent: { blue: '#2563EB', deepBlue: '#1D4ED8', cyan: '#06B6D4' },
        dark: { bg: '#020617', card: '#0F172A', cardLight: '#1E293B', text: '#F8FAFC' }
      },
      fontFamily: { inter: ['Inter', 'sans-serif'] },
      backgroundImage: {
        'glow-radial': 'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.15) 0%, transparent 70%)',
        'glow-beige': 'radial-gradient(circle at 80% 20%, rgba(245,245,220,0.08) 0%, transparent 60%)',
      },
      boxShadow: {
        'premium': '0 20px 60px -15px rgba(0,0,0,0.15)',
        'premium-dark': '0 20px 60px -15px rgba(0,0,0,0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}