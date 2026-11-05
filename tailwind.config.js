/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    screens: {
      xs: '320px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
      '3xl': '1920px',
      '4xl': '2560px',
    },
    extend: {
      colors: {
        brand: {
          forest: '#0B211C',
          deep: '#12352B',
          gold: '#C9A24A',
          champagne: '#E7D5A0',
          offwhite: '#F7F6F1',
          white: '#FFFFFF',
          text: '#18352C',
          muted: '#46534D',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Cinzel', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: 'var(--container-max, 1360px)',
      },
      height: {
        header: 'var(--header-height, 5rem)',
      },
      borderRadius: {
        brand: 'var(--radius-md, 0.5rem)',
        'brand-lg': 'var(--radius-lg, 0.75rem)',
      },
      boxShadow: {
        subtle: 'var(--shadow-subtle)',
        elevated: 'var(--shadow-elevated)',
        gold: 'var(--shadow-gold)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '250ms',
        slow: '400ms',
      },
    },
  },
  plugins: [],
};