/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#050505",
          purple: "#6366f1",
          indigo: "#4f46e5",
        },
      },
      backgroundImage: {
        'aura-gradient': "linear-gradient(to bottom right, #6366f1, #000000, #4f46e5)",
      },
    },
  },
  plugins: [],
}