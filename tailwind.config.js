/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 40% 98% / 1)',
        accent: 'hsl(145 71% 40% / 1)',
        primary: 'hsl(220 4% 20% / 1)',
        surface: 'hsl(0 0% 100% / 1)',
        'text-primary': 'hsl(220 10% 15% / 0.9)',
        'text-secondary': 'hsl(220 10% 15% / 0.6)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
        'xl': '24px',
      },
      boxShadow: {
        'lg': '0 8px 24px hsla(0 0% 0% / 0.12)',
        'md': '0 4px 6px -1px hsl(0 0% 0% / 0.1), 0 2px 4px -2px hsl(0 0% 0% / 0.1)',
        'sm': '0 1px 2px 0 hsl(0 0% 0% / 0.05)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.2, 0.8, 0.4, 1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.2, 0.8, 0.4, 1)',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}