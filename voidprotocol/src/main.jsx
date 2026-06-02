/**
 * src/main.jsx
 * ─────────────────────────────────────────────
 * React application entry point.
 * Mounts the root <App /> component into the #root div in index.html.
 *
 * You generally don't need to edit this file unless you're adding:
 *   - A React Router (import { BrowserRouter } from "react-router-dom")
 *   - A global state provider (Redux, Zustand, React Context)
 *   - Analytics initialisation (Mixpanel, PostHog, etc.)
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

/* Global CSS — imports Tailwind's base, components, and utilities */
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  /**
   * StrictMode runs extra checks in development only (no impact on production).
   * It will double-invoke some functions to help catch side effects.
   * Remove <React.StrictMode> if it causes issues with third-party libraries.
   */
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
