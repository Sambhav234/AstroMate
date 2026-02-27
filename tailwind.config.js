/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        body: ["var(--font-dm)", "sans-serif"],
      },
      colors: {
        bg:      "#04050f",
        surface: "#0b0d1f",
        accent:  "#7df9c8",
        gold:    "#f7c948",
        muted:   "#4a4b6a",
        border:  "#12142a",
      },
      keyframes: {
        // gentle floating bob for the astronaut
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-3deg)" },
          "50%":       { transform: "translateY(-14px) rotate(3deg)" },
        },
        // star twinkle
        twinkle: {
          "0%, 100%": { opacity: "0" },
          "50%":       { opacity: "1" },
        },
        // scroll indicator drip
        drip: {
          "0%":   { transform: "scaleY(0)", transformOrigin: "top" },
          "50%":  { transform: "scaleY(1)", transformOrigin: "top" },
          "51%":  { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        float:   "float 4.5s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        drip:    "drip 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
