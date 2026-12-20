/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sun: "#FFD95A",
        cream: "#FFF9E9",
        ig: "#F77737",
        pale: "#FFF0B8",
        gold: "#F5B82E",
        ink: "#252525",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 8px 30px -12px rgba(37,37,37,.18)",
        btn: "0 10px 24px -10px rgba(247,119,55,.7)",
      },
      keyframes: {
        pop: { "0%": { opacity: 0, transform: "translateY(8px) scale(.96)" }, "100%": { opacity: 1, transform: "none" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        pulseRing: { "0%": { transform: "scale(.6)", opacity: 0.8 }, "100%": { transform: "scale(1.6)", opacity: 0 } },
        dot: { "0%,80%,100%": { transform: "translateY(0)", opacity: 0.4 }, "40%": { transform: "translateY(-4px)", opacity: 1 } },
      },
      animation: {
        pop: "pop .25s ease-out both",
        spinSlow: "spinSlow 24s linear infinite",
        pulseRing: "pulseRing 2s ease-out infinite",
        dot: "dot 1.2s infinite",
      },
    },
  },
  plugins: [],
};
