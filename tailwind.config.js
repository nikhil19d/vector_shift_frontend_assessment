/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,tsx,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        jetbrains: ["JetBrains Mono", "monospace"]
      },
      colors: {
        canvas: "var(--canvas-bg)",
        canvasDot: "var(--canvas-dot)",
        surface: "var(--surface)",
        borderFill: "var(--border)",
        textPrimary: "var(--text-primary)",
        textSecondary: "var(--text-secondary)",
        accent: "var(--accent)",
        accentForeground: "var(--accent-foreground)",
        connector: "var(--connector)"
      }
    },
  },
  plugins: [],
  darkMode: 'class'
}

