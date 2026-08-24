/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        rice: {
          DEFAULT: "#FBF6EC",
          card: "#FFFDF8",
          line: "#E9DFCC",
        },
        ink: {
          DEFAULT: "#2B2420",
          soft: "#5C5248",
        },
        sindoor: {
          DEFAULT: "#C13B2E",
          dark: "#9C2E24",
          light: "#E8574A",
        },
        marigold: {
          DEFAULT: "#E4A83B",
          dark: "#C98D24",
          light: "#F3C876",
        },
        pine: {
          DEFAULT: "#3F6650",
          dark: "#2E4C3B",
          light: "#6E9179",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Work Sans'", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(43, 36, 32, 0.06)",
        lift: "0 12px 28px rgba(43, 36, 32, 0.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "slide-in": "slide-in 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};
