/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#5A67D8",
        "secondary": "#A0AEC0",
        "accent": "#38B2AC",
        "background-light": "#f6f6f8",
        "background-dark": "#1A202C",
        "surface-dark": "#2D3748"
      },
      fontFamily: {
        "display": ["Space Grotesk", "Noto Sans KR", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}