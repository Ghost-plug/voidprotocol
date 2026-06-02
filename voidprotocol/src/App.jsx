/**
 * src/App.jsx
 * ─────────────────────────────────────────────
 * Root application component. Assembles all sections in order.
 *
 * SECTION ORDER (top to bottom):
 *   1. FloatingNav  — sticky header with logo + social links
 *   2. HeroSection  — headline, subheadline, waitlist form
 *   3. BentoGrid    — feature/tokenomics cards
 *   4. Footer       — copyright + CTA link
 *
 * TO ADD A NEW SECTION:
 *   1. Create src/components/YourSection.jsx
 *   2. Import it below
 *   3. Add <YourSection /> inside the root <div>
 *
 * TO REMOVE A SECTION:
 *   Delete the import and the JSX tag. The page will reflow automatically.
 *
 * GLOBAL STYLES (background, font, selection colour) are applied on the
 * root <div> using inline styles that reference the COLORS token object.
 */

import { COLORS } from "./constants/colors";
import FloatingNav  from "./components/FloatingNav";
import HeroSection  from "./components/HeroSection";
import BentoGrid    from "./components/BentoGrid";
import Footer       from "./components/Footer";

export default function App() {
  return (
    <div
      className="min-h-screen antialiased"
      style={{
        /*
         * Page background gradient: "Void Obsidian" → slightly lighter.
         * TO CHANGE: update COLORS.bg and COLORS.bgDeep in constants/colors.js
         */
        background: `linear-gradient(160deg, ${COLORS.bg} 0%, #111115 100%)`,
        color: COLORS.textPrimary,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <FloatingNav />
      <HeroSection />
      <BentoGrid />
      <Footer />
    </div>
  );
}
