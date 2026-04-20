/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        popIn: {
          "0%": { transform: "scale(0)" },
          "60%": { transform: "scale(1.15)" },
          "100%": { transform: "scale(1)" },
        },
        winPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        flipIn: {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(180deg)" },
        },
        matchBounce: {
          "0%, 100%": { transform: "rotateY(180deg) scale(1)" },
          "50%": { transform: "rotateY(180deg) scale(1.12)" },
        },
        confettiFly: {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(-60px) rotate(360deg)", opacity: "0" },
        },
      },
      animation: {
        popIn: "popIn 0.2s ease-out",
        winPulse: "winPulse 0.8s ease-in-out 3",
        matchBounce: "matchBounce 0.3s ease-out",
        confettiFly: "confettiFly 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};
