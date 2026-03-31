/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Baloo 2'", "cursive"],
        body: ["'Nunito'", "sans-serif"],
      },
      colors: {
        primary: "#58cc02",
        "primary-dark": "#46a302",
        blue: "#1cb0f6",
        "blue-dark": "#0a96dc",
        red: "#ff4b4b",
        orange: "#ff9600",
        gold: "#ffc800",
        purple: "#ce82ff",
        bg: "#1a1a2e",
        surface: "#16213e",
        card: "#1a2744",
        border: "#2a3a5c",
      },
      animation: {
        "bounce-slow": "bounce 2s infinite",
        "pulse-slow": "pulse 3s infinite",
        "slide-up": "slideUp 0.3s ease",
        "fade-in": "fadeIn 0.2s ease",
      },
      keyframes: {
        slideUp: {
          from: { transform: "translateY(20px)", opacity: 0 },
          to: { transform: "translateY(0)", opacity: 1 },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
