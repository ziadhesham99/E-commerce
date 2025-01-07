/** @type {import('tailwindcss').Config}
 *  */
import tailwindScrollbar from 'tailwind-scrollbar';
import tailwindcssRtl from 'tailwindcss-rtl';
export default {
  darkMode:'selector',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        error:'#dc2626',//red-600
        l: {
          pbg: '#e0f2fe', // sky-100
          sbg: '#63b3ed', // sky-300
          primary: '#003954', // sky-800
          secondary: '#075985', // sky-600
          btn: '#0369a1', // sky-700
          btnHover: '#0284c7', // sky-500
          btnShadow: '#38bdf8', // sky-400
          btnText: '#e0f2fe', // sky-100
          formBorder: '#38bdf8', // sky-400
          formText_Focus: '#0284c7', // sky-500
        },
        d: {
          pbg: '#1c1917', // stone-900
          sbg: '#44403c', // stone-800
          primary: '#f5f5f4', // stone-100
          secondary:'#d6d3d1', //stone-300
          btn: '#a8a29e', // stone-600
          btnHover: '#78716c', // stone-700
          btnText: '#fafaf9', // stone-50
          btnShadow: '#44403c' ,// stone-800
          formBorder:'#a8a29e', // stone-600
          formText_Focus:'#a8a29e',//stone-400
        }
      },

    },
  },
  plugins: [tailwindScrollbar ,tailwindcssRtl],
}

