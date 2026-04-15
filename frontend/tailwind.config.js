/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yt: {
          black: "#0f0f0f",
          gray: "#272727",
          lightGray: "#aaaaaa",
          hover: "#3f3f3f"
        }
      }
    },
  },
  plugins: [],
}
