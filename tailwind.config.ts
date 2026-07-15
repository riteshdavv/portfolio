import type { Config } from 'tailwindcss'

// 1. We need this utility to flatten the color palette for the plugin below
const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

const config: Config = {
  // 2. Ensure dark mode is enabled (Aurora looks best with dark mode support)
  darkMode: "class",

  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: "#9D7238", // The gold/brown button color
        "background-light": "#FFF5E6", // The warm cream background
        "background-dark": "#1A1612", // A very dark brown/black for dark mode
        "text-main-light": "#2D241C", // Dark brown for text
        "text-main-dark": "#FFF5E6", // Cream for dark mode text
        "surface-light": "#FFFFFF",
        "surface-dark": "#2C2520",
        "accent-light": "#F2E3CE", // Lighter beige for checkmarks bg
        "accent-dark": "#3E342B",
      },
      fontFamily: {
        display: ['var(--font-display)', 'Playfair Display', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'var(--font-poppins)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
      },
      borderRadius: {
        DEFAULT: "1rem",
        'xl': "1rem",
        '2xl': "1.5rem",
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(157, 114, 56, 0.1)',
      },
      // 3. Add the specific animation settings for the Aurora Background
      animation: {
        aurora: "aurora 60s linear infinite",
      },
      keyframes: {
        aurora: {
          from: {
            backgroundPosition: "50% 50%, 50% 50%",
          },
          to: {
            backgroundPosition: "350% 50%, 350% 50%",
          },
        },
      },
    },
  },
  plugins: [
    // 4. Add the custom plugin to the list
    addVariablesForColors,
  ],
}

// 5. This function exposes Tailwind colors as CSS variables (e.g., var(--blue-500))
// This is strictly required for the AuroraBackground component to work.
function addVariablesForColors({ addBase, theme }: any) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

export default config