/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "cursive"],
        heading: ["'Rajdhani'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        red: {
          400: "#ff4d4d",
          500: "#e63030",
          600: "#cc2222",
          900: "#1a0000",
        },
        dark: {
          950: "#020202",
          900: "#080808",
          800: "#0f0f0f",
          700: "#161616",
          600: "#1e1e1e",
        },
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-red": "pulseRed 2s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        pulseRed: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(230,48,48,0)" },
          "50%": { boxShadow: "0 0 20px 4px rgba(230,48,48,0.3)" },
        },
      },
    },
  },
  plugins: [],
};
