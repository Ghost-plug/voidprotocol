/**
 * src/components/FloatingNav.jsx
 * ─────────────────────────────────────────────
 * Sticky frosted-glass navigation header.
 *
 * CUSTOMISATION GUIDE:
 *   Protocol name  → change "VOID" and "PROTOCOL" text in the logo span
 *   Logo icon      → swap the <Hexagon> for any Lucide icon
 *   Social links   → update the href="#" values with your real URLs
 *   Nav links      → add <a> tags inside the nav if you need page sections
 */

import { motion } from "framer-motion";
import { Twitter, MessageCircle, Hexagon } from "lucide-react";
import { COLORS } from "../constants/colors";
import { navSlide } from "../constants/animations";

/* ── Social link URLs — update these with your real profiles ── */
const SOCIAL_LINKS = {
  twitter: "https://twitter.com/VoidProtocol",   // ← your Twitter/X handle
  discord: "https://discord.gg/voidprotocol",    // ← your Discord invite link
};

export default function FloatingNav() {
  return (
    <motion.header
      initial={navSlide.initial}
      animate={navSlide.animate}
      transition={navSlide.transition}
      style={{
        background: "rgba(9,9,11,0.72)",
        backdropFilter: "blur(18px)",
        borderBottom: `1px solid ${COLORS.border}`,
      }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* ── Logo ── */}
        <div className="flex items-center gap-2">
          {/*
            Logo icon: <Hexagon> from Lucide.
            TO CHANGE: replace with any Lucide icon, e.g. <Zap>, <Shield>, <Layers>
            Keep size={22} and the fill/color style for consistency.
          */}
          <Hexagon
            size={22}
            style={{ color: COLORS.accent, fill: COLORS.accent }}
            strokeWidth={0}
          />
          {/*
            Protocol name split into two spans so the second half
            renders in the accent colour. TO REBRAND: change "VOID" and "PROTOCOL".
          */}
          <span
            className="text-base font-semibold tracking-widest uppercase"
            style={{
              color: COLORS.textPrimary,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "0.18em",
            }}
          >
            VOID<span style={{ color: COLORS.accent }}>PROTOCOL</span>
          </span>
        </div>

        {/* ── Social Icons ── */}
        <div className="flex items-center gap-4">
          <motion.a
            href={SOCIAL_LINKS.twitter}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15 }}
            style={{ color: COLORS.textMuted }}
            className="transition-colors hover:text-[#ccff00]"
            aria-label="Follow on Twitter / X"
          >
            <Twitter size={18} />
          </motion.a>

          <motion.a
            href={SOCIAL_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15 }}
            style={{ color: COLORS.textMuted }}
            className="transition-colors hover:text-[#00f0ff]"
            aria-label="Join our Discord"
          >
            <MessageCircle size={18} />
          </motion.a>
        </div>

      </div>
    </motion.header>
  );
}
