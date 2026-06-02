/** @type {import('tailwindcss').Config} */
export default {
  /**
   * Content Paths — tells Tailwind which files to scan for class names.
   * If you add new directories (e.g., src/pages/), add them here
   * so Tailwind includes those classes in the production build.
   */
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // scans all JS/JSX files in src/
  ],

  theme: {
    extend: {
      /**
       * Custom Colors — mirrors the COLORS design tokens in the app.
       * You can now use these as Tailwind classes, e.g.:
       *   bg-void-bg, text-void-accent, border-void-border
       *
       * TO REBRAND: change the hex values here AND in src/constants/colors.js
       */
      colors: {
        void: {
          bg: "#09090b",
          "bg-deep": "#111115",
          "bg-card": "rgba(255,255,255,0.03)",
          border: "rgba(255,255,255,0.07)",
          accent: "#ccff00",   // Acid Chartreuse — primary CTA color
          peach: "#ff7a59",    // Electric Peach — secondary accent
          teal: "#00f0ff",     // Bioluminescent Teal — tertiary accent
          "text-primary": "#f4f4f5",
          "text-muted": "#71717a",
        },
      },

      /**
       * Custom Fonts — referenced in components via fontFamily style props.
       * These are loaded via Google Fonts in index.html (see <head>).
       * TO CHANGE FONT: update both here and the <link> tag in index.html.
       */
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"], // headings, logo, buttons
        body: ["Inter", "sans-serif"],             // body text, descriptions
      },

      /**
       * Custom grid row sizing for the Bento layout.
       * The auto-rows utility used on the grid: auto-rows-[minmax(180px,auto)]
       */
      gridRowStart: {
        "span-2": "span 2",
      },
    },
  },

  plugins: [
    /* Uncomment if you want Tailwind's typography plugin for prose content:
       Run: npm install -D @tailwindcss/typography
    */
    // require("@tailwindcss/typography"),
  ],
};
