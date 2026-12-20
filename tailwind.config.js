/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#08080A",
        surface: "#111114",
        elevated: "#18181C",
        hairline: "rgba(255, 255, 255, 0.08)",
        ink: "#F5F5F4",
        secondary: "#A1A1AA",
        muted: "#636369",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};
