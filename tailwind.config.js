/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index.tsx",
    "./App.tsx",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./config/**/*.ts",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#004ea1",
          blueLight: "#e6f0fa",
          blueDark: "#003a78",
          red: "#da1f26",
          redLight: "#feecee",
          redDark: "#b0191f",
          sage: "#7C9A8E",
          sageLight: "#E8F0EC",
          sageDark: "#5B7A6E",
          earth: "#8B7355",
          earthLight: "#F5F0EB",
          cream: "#FAF7F2",
        },
        neutral: {
          50: "#fdfbf7",
          100: "#f7f2ea",
          200: "#ede5d8",
          800: "#1a2332",
          900: "#001a35",
        },
      },
      fontFamily: {
        sans: ["Roboto Slab Variable", "Roboto Slab", "Georgia", "serif"],
        serif: ["Roboto Slab Variable", "Roboto Slab", "Georgia", "serif"],
      },
      animation: {
        "bounce-subtle": "bounce-subtle 3s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.7s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-in-left": "slide-in-left 0.6s ease-out forwards",
        "slide-in-right": "slide-in-right 0.6s ease-out forwards",
        "scale-in": "scale-in 0.5s ease-out forwards",
        counter: "counter 2s ease-out forwards",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
};
