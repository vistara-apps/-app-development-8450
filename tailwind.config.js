/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 80%, 50%)',
        accent: 'hsl(160, 70%, 45%)',
        success: 'hsl(140, 60%, 40%)',
        warning: 'hsl(35, 80%, 50%)',
        danger: 'hsl(0, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        bg: 'hsl(210, 35%, 97%)',
        'neutral-100': 'hsl(0, 0%, 95%)',
        'neutral-500': 'hsl(0, 0%, 50%)',
        'neutral-900': 'hsl(0, 0%, 10%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '24px',
      },
      boxShadow: {
        'sm': '0 2px 4px hsla(0, 0%, 0%, 0.05)',
        'md': '0 4px 8px hsla(0, 0%, 0%, 0.1)',
        'lg': '0 8px 16px hsla(0, 0%, 0%, 0.12)',
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.08)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      }
    },
  },
  plugins: [],
}