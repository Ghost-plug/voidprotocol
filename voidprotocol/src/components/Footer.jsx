/**
 * src/components/Footer.jsx
 * ─────────────────────────────────────────────
 * Minimal site footer with copyright notice and a whitepaper CTA link.
 *
 * CUSTOMISATION GUIDE:
 *   Copyright text  → update "VoidProtocol Labs" and the year
 *   CTA link text   → update "Read the Whitepaper"
 *   CTA link href   → update WHITEPAPER_URL below with your real URL
 *   Extra links     → duplicate the <motion.a> block for more footer links
 */

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COLORS } from "../constants/colors";

/* ── Update this with the real URL when your whitepaper is published ── */
const WHITEPAPER_URL = "#"; // e.g. "https://docs.voidprotocol.xyz/whitepaper"

export default function Footer() {
  return (
    <footer
      className="px-6 py-10 mt-10"
      style={{ borderTop: `1px solid ${COLORS.border}` }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Copyright — update year and company name as needed */}
        <p className="text-xs" style={{ color: COLORS.textMuted }}>
          © 2025 VoidProtocol Labs. All rights reserved.
        </p>

        {/*
          CTA link with animated arrow nudge on hover.
          The arrow moves 4px to the right on hover via whileHover={{ x: 4 }}.
          TO CHANGE TEXT: update "Read the Whitepaper"
          TO CHANGE URL: update the WHITEPAPER_URL constant above
        */}
        <motion.a
          href={WHITEPAPER_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 4 }}
          className="text-sm font-medium flex items-center gap-1.5 transition-colors"
          style={{ color: COLORS.accent }}
        >
          Read the Whitepaper <ArrowRight size={14} />
        </motion.a>

      </div>
    </footer>
  );
}
