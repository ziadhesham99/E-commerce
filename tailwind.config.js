/** @type {import('tailwindcss').Config}
 *  */
import tailwindScrollbar from 'tailwind-scrollbar';
import tailwindcssRtl from 'tailwindcss-rtl';
export default {
  darkMode: 'selector',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        error: '#dc2626',
        l: {
          pbg: '#e0f2fe',
          sbg: '#63b3ed',
          primary: '#003954',
          secondary: '#075985',
          btn: '#0369a1',
          btnHover: '#0284c7',
          btnShadow: '#38bdf8',
          btnText: '#e0f2fe',
          formBorder: '#38bdf8',
          formText_Focus: '#0284c7',
        },
        d: {
          pbg: '#1c1917',
          sbg: '#44403c',
          primary: '#f5f5f4',
          secondary: '#d6d3d1',
          btn: '#a8a29e',
          btnHover: '#78716c',
          btnText: '#fafaf9',
          btnShadow: '#44403c',
          formBorder: '#a8a29e',
          formText_Focus: '#a8a29e',
        },
      },
    },
  },
  plugins: [tailwindScrollbar, tailwindcssRtl, require('tailwindcss-animate')],
};
