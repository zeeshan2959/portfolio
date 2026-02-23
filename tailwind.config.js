/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#6366f1",
          light: "#818cf8",
          dark: "#4f46e5",
          muted: "rgba(99,102,241,0.12)",
        },
        surface: {
          DEFAULT: "#f8fafc",
          card: "#ffffff",
          border: "rgba(0,0,0,0.06)",
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(0,0,0,0.08)",
        "card-hover": "0 20px 40px -12px rgba(99,102,241,0.2)",
        "card-dark": "0 4px 24px -4px rgba(0,0,0,0.3)",
        "card-hover-dark": "0 20px 40px -12px rgba(99,102,241,0.25)",
      },
    },
  },
  plugins: [],
};
