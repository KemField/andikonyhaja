/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F3EA',
        butter: '#FFF4C3',
        stone: '#D9D3C6',
        card: '#EFE9DC',
        ink: {
          primary: '#1F2418',
          secondary: '#3A422F',
        },
        olive: {
          brand: '#5B6940',
          action: '#3D4829',
          hover: '#2E371E',
        },
        caramel: {
          brand: '#B38655',
          ink: '#6B4C2A',
        },
        danger: {
          bg: '#FBEAE8',
          ink: '#7A1C1C',
          border: '#C97B74',
        },
      },
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
