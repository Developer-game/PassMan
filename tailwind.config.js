/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        float: "float 4s ease-in-out infinite",
         textReveal: "textReveal 0.8s ease-out forwards",
    glow: "glow 2.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        textReveal: {
      "0%": {
        opacity: "0",
        transform: "translateY(8px)",
      },
      "100%": {
        opacity: "1",
        transform: "translateY(0)",
      },
    },
    glow: {
      "0%, 100%": {
        textShadow: "0 0 0px rgba(99,102,241,0.4)",
      },
      "50%": {
        textShadow: "0 0 12px rgba(99,102,241,0.8)",
      },
    },
      },
    },
  },
 

  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.scrollbar-hide': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
      })
    },
  ],
};
