export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f8f4ff",
          100: "#ede4ff",
          500: "#c77dff",
          600: "#b545d9",
          700: "#9d4edd",
          800: "#7209b7",
          900: "#560bad",
        },
        dark: {
          bg: "#0f0c1e",
          surface: "#1a1629",
          text: "#e5e5e5",
        }
      },
      backgroundImage: {
        'gradient-purple': 'linear-gradient(135deg, #7209b7 0%, #b545d9 50%, #560bad 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1a1629 0%, #0f0c1e 100%)',
      },
      backdropFilter: {
        'blur': 'blur(10px)',
      },
    },
  },
  plugins: [],
}
