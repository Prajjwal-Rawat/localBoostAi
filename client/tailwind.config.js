/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary
        primary: {
          50: '#F0F7FF',
          100: '#E0EFFF',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        // Background
        bg: {
          white: '#FFFFFF',
          light: '#F8FAFC',
        },
        // Text
        text: {
          black: '#0F172A',
          gray: '#64748B',
        },
        // Status
        success: '#16A34A',
        warning: '#F59E0B',
        error: '#DC2626',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'shadow-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'shadow-md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'shadow-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
      spacing: {
        '80': '80px',
      },
    },
  },
  plugins: [],
}

