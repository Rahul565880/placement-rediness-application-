/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(245, 58%, 51%)',
          50: 'hsl(245, 58%, 95%)',
          100: 'hsl(245, 58%, 90%)',
          200: 'hsl(245, 58%, 80%)',
          300: 'hsl(245, 58%, 70%)',
          400: 'hsl(245, 58%, 60%)',
          500: 'hsl(245, 58%, 51%)',
          600: 'hsl(245, 58%, 45%)',
          700: 'hsl(245, 58%, 35%)',
          800: 'hsl(245, 58%, 25%)',
          900: 'hsl(245, 58%, 15%)',
        },
        background: '#F7F6F3',
        foreground: '#111111',
        accent: '#8B0000',
        success: '#4A7C59',
        warning: '#B8860B',
        muted: '#6B6B6B',
        border: '#E5E5E5',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        'heading-xl': ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'heading-lg': ['36px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-md': ['28px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'body-lg': ['18px', { lineHeight: '1.7' }],
        'body': ['16px', { lineHeight: '1.6' }],
        'small': ['14px', { lineHeight: '1.5' }],
      },
      spacing: {
        '2': '8px',
        '4': '16px',
        '6': '24px',
        '10': '40px',
        '16': '64px',
      },
      maxWidth: {
        'text': '720px',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
      },
      borderRadius: {
        'DEFAULT': '4px',
      },
    },
  },
  plugins: [],
}

