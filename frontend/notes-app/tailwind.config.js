/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      colors:{
        primary:"#2BB5FF",
        secondary:"#2A2A2A",
        tertiary:"#ECECEC",
        mediumText:"#999B9F",
        darkerText:"#85878D"
      }
    },
  },
  plugins: [],
}

