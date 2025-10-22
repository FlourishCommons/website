/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--background)",
        fg: "var(--foreground)",
        primary: "var(--color-primary, #22c55e)",
        secondary: "var(--color-secondary, #16a34a)",
        accent: "var(--color-accent, #10b981)",
        muted: "var(--color-muted, #6b7280)",
      },
      fontFamily: {
        sans: ["Geist Sans", "Arial", "Helvetica", "sans-serif"],
        mono: ["Geist Mono", "monospace"],
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
