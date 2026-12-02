/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./features/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F7F7F5",
        surface: "#FFFFFF",
        primaryText: "#121212",
        secondaryText: "#727272",
        border: "#E9E9E6",
        brand: "#182B3A",
        brandPressed: "#0f1c26",
        positive: "#35765A",
        warning: "#F59E0B", // Muted amber
        error: "#A84D4D"
      }
    },
  },
  plugins: [],
  presets: [require("nativewind/preset")],
}
