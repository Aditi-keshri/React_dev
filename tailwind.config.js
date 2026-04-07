/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08111f',
        mist: '#eef6ff',
        glow: '#6ee7f9',
        coral: '#ff7a59',
        gold: '#f6c667',
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui'],
        body: ['Manrope', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        panel: '0 30px 80px rgba(8, 17, 31, 0.28)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top left, rgba(110, 231, 249, 0.25), transparent 34%), radial-gradient(circle at bottom right, rgba(255, 122, 89, 0.22), transparent 30%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        rise: 'rise 500ms ease-out both',
      },
    },
  },
  plugins: [],
};
