import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite Configuration
 * Docs: https://vitejs.dev/config/
 *
 * ─── IMPORTANT FOR GITHUB PAGES ───────────────────────────────────────────
 * The `base` option must match your GitHub repository name so that all
 * asset paths (JS, CSS, images) resolve correctly after deployment.
 *
 * HOW TO SET IT:
 *   1. If deploying to:  https://<username>.github.io/<repo-name>/
 *      Set base to:      "/<repo-name>/"
 *      Example:          base: "/voidprotocol-landing/"
 *
 *   2. If deploying to a custom domain (e.g. voidprotocol.xyz):
 *      Set base to:      "/"
 *      Example:          base: "/"
 *
 *   3. If deploying to a GitHub user/org root page (<username>.github.io):
 *      Set base to:      "/"
 * ──────────────────────────────────────────────────────────────────────────
 */
export default defineConfig({
  plugins: [react()],

  /* ── Change this to match YOUR repo name on GitHub ── */
  base: "/voidprotocol-landing/",

  build: {
    /* Output directory — GitHub Actions will deploy from here */
    outDir: "dist",

    /* Generate source maps for easier debugging in production */
    sourcemap: false, // Set to true if you want to debug production builds

    /* Rollup options for chunking */
    rollupOptions: {
      output: {
        /**
         * Manual chunk splitting:
         * Keeps vendor libraries (React, Framer Motion) in a separate
         * cached chunk so users don't re-download them on every deploy.
         */
        manualChunks: {
          vendor: ["react", "react-dom"],
          animations: ["framer-motion"],
          icons: ["lucide-react"],
        },
      },
    },
  },

  server: {
    /* Port for local dev — change if 5173 is taken on your machine */
    port: 5173,
    open: true, // Auto-opens browser on `npm run dev`
  },
});
