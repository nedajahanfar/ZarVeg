/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
      darkgreen:"#386641",
      medgreen:"#6A994E",
      lightgreen:"#A7C957",
      cream:"#F2E8CF",
      coral:"#BC4749",
    },
  },
  plugins: [],
}}