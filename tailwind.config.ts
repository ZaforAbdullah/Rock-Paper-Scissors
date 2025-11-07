/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          scissors: {
            from: 'hsl(39, 89%, 49%)',
            to: 'hsl(40, 84%, 53%)',
          },
          paper: {
            from: 'hsl(230, 89%, 62%)',
            to: 'hsl(230, 89%, 65%)',
          },
          rock: {
            from: 'hsl(349, 71%, 52%)',
            to: 'hsl(349, 70%, 56%)',
          },
          lizard: {
            from: 'hsl(261, 73%, 60%)',
            to: 'hsl(261, 72%, 63%)',
          },
          spock: {
            from: 'hsl(189, 59%, 53%)',
            to: 'hsl(189, 58%, 57%)',
          },
        },
        neutral: {
          'dark-text': 'hsl(229, 25%, 31%)',
          'score-text': 'hsl(229, 64%, 46%)',
          'header-outline': 'hsl(217, 16%, 45%)',
        },
      },
      fontFamily: {
        barlow: ['Barlow Semi Condensed', 'sans-serif'],
      },
      fontWeight: {
        600: '600',
        700: '700',
      },
      backgroundImage: {
        'radial-gradient':
          'radial-gradient(hsl(214, 47%, 23%), hsl(237, 49%, 15%))',
        triangle: "url('/images/bg-triangle.svg')",
        pentagon: "url('/images/bg-pentagon.svg')",
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scale-in': 'scale-in 0.5s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
      },
      keyframes: {
        'scale-in': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
