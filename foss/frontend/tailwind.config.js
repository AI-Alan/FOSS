/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // FOSS United Inspired Color Palette
                // Primary Navy - main brand color from FOSS United
                fossNavy: "#1a365d",
                // Light Navy - for hover states and accents
                fossNavyLight: "#2d3748",
                // Primary Blue - FOSS United's signature blue
                fossBlue: "#3182ce",
                // Light Blue - for accents and links
                fossBlueLight: "#4299e1",
                // Success Green - for positive actions and highlights
                fossGreen: "#38a169",
                // Clean White - for backgrounds and cards
                fossWhite: "#ffffff",
                // Light Gray - for section backgrounds (FOSS United style)
                fossBgLight: "#f7fafc",
                // Medium Gray - for secondary backgrounds
                fossGray: "#edf2f7",
                // Primary Text - dark navy for headings
                fossTextPrimary: "#1a365d",
                // Secondary Text - medium gray for descriptions
                fossTextSecondary: "#4a5568",
                // Light Text - for subtle information
                fossTextLight: "#718096",
                // Dark Background - for hero sections and footer
                fossDark: "#1a202c",
                // Accent Orange - for CTAs and highlights
                fossOrange: "#ed8936",
            },
        },
    },
    plugins: [],
};
