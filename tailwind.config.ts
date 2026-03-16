/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#e11d48",    // Un rouge vif et dynamique
          dark: "#0a0a0a",   // Un noir très profond
          light: "#ffffff",  // Blanc pur
        },
      },
      backgroundImage: {
        // Un dégradé qui part du rouge vers le noir pour le côté "Aura"
        'aura-red': "linear-gradient(to bottom right, #e11d48, #0a0a0a)",
      },
    },
  },
  plugins: [],
}