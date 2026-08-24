/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        marble: {
          DEFAULT: "#f7edc8",
          light: "#fff8e6",
          dark: "#f0dc9c",
        },
        ink: {
          DEFAULT: "#2b2013",
          light: "#4c3b22",
          dark: "#1d1509",
        },
        oxblood: {
          DEFAULT: "#7a1f22",
          light: "#9c2b2e",
          dark: "#4f1315",
        },
        brass: {
          DEFAULT: "#d1a52f",
          light: "#f0cf5e",
          dark: "#7d5c18",
        },
        wood: {
          DEFAULT: "#3b2a20",
          light: "#4f3a2c",
        },
      },
      fontFamily: {
        /* Chonburi echoes the hand-drawn Art-Deco lettering of the shop logo:
           fat tapering bowls, hairline joins, blocky stems. Display only. */
        serif: ["'Chonburi'", "Georgia", "serif"],
        sans: ["'Work Sans'", "sans-serif"],
        script: ["'Chonburi'", "Georgia", "serif"],
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
