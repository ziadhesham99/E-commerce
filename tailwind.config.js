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
          pbg: '#f0f9ff', // sky-50
          sbg:'#90cdf4', // sky-200
          primary: '#0c4a6e',// sky-900
          secondary: '#0369a1',// sky-700
          btn: '#0284c7', // sky-600
          btnHover: '#0369a1', // sky-700
          btnShadow: '#7dd3fc', // sky-400
          btnText: '#f0f9ff', // sky-50
          formBorder: '#7dd3fc', // sky-300
          formText_Focus:'#0ea5e9',//sky-500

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

