/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // 👈 make sure React files are included
  ],
  theme: {
    extend: {
      colors: {
        customGray: "#5A5959",
        customYellow: "#FFEAAE",
        darkYellow: "#FCCA3F",
        customOrange: "#F6820c",
      },
    },
  },
  plugins: [],
}
