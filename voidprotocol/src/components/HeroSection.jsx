/**
 * src/components/HeroSection.jsx
 * ─────────────────────────────────────────────
 * Full-viewport hero with animated headline, subheadline, and waitlist form.
 *
 * CUSTOMISATION GUIDE:
 *   Headline       → change the H1 text (lines marked TO CHANGE below)
 *   Subheadline    → change the <p> text
 *   Badge text     → change the launch date / status text
 *   Waitlist note  → change "3,412 already joined" to your real count
 *   Mesh colours   → edit the radial-gradient values in vp-mesh style
 */

import { motion } from "framer-motion";
import { COLORS } from "../constants/colors";
import { fadeUp } from "../constants/animations";
import WaitlistForm from "./WaitlistForm";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">

      {/*
        ── Ambient Background Mesh ──────────────────────────────────────────
        Three overlapping radial gradients create a subtle colour atmosphere.
        TO CHANGE COLOURS: edit the rgba() values. The three gradients use:
          - teal (#00f0ff) at bottom-left
          - chartreuse (#ccff00) at top-right
          - peach (#ff7a59) at bottom-center
        TO REMOVE: delete this entire div for a flat dark background.
      */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 20% 60%, rgba(0,240,255,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 60% 50% at 80% 30%, rgba(204,255,0,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 50% 100%, rgba(255,122,89,0.05) 0%, transparent 60%)
          `,
        }}
        aria-hidden="true"
      />

      {/*
        ── Live Status Badge ────────────────────────────────────────────────
        Small pill above the headline. The dot pulses via CSS animation.
        TO CHANGE TEXT: update "Testnet Launching Q3 2025" below.
        TO CHANGE COLOUR: update the rgba border/background values.
      */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
        className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase"
        style={{
          background: "rgba(204,255,0,0.07)",
          border: `1px solid rgba(204,255,0,0.2)`,
          color: COLORS.accent,
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: COLORS.accent }}
          aria-hidden="true"
        />
        {/* TO CHANGE: update launch status text here */}
        Testnet Launching Q3 2025
      </motion.div>

      {/*
        ── H1 Headline ──────────────────────────────────────────────────────
        The gradient text ("That Owns") uses a linear-gradient + background-clip trick.
        Line 1 and Line 2 are separated by a <br /> for dramatic wrapping.

        TO CHANGE THE HEADLINE: replace "The Protocol", "That Owns",
          and "Its Own Liquidity." with your copy.

        TO CHANGE GRADIENT COLOURS: update the two colors in the linear-gradient
          inside the <span> style prop. Current: chartreuse → teal.
      */}
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1}
        className="text-center max-w-4xl text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-6"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          color: COLORS.textPrimary,
        }}
      >
        The Protocol{" "}
        <span
          style={{
            background: `linear-gradient(135deg, ${COLORS.accent} 0%, ${COLORS.teal} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          That Owns
        </span>
        <br />
        Its Own Liquidity.
      </motion.h1>

      {/*
        ── Subheadline ──────────────────────────────────────────────────────
        One concise sentence that explains the protocol's key benefit.
        TO CHANGE: replace the text inside the <p> tag.
      */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={2}
        className="text-center max-w-xl text-base sm:text-lg mb-10 leading-relaxed"
        style={{ color: COLORS.textMuted }}
      >
        VoidProtocol is a self-sovereign DeFi layer where the protocol accumulates,
        holds, and compounds its own liquidity — eliminating mercenary capital forever.
      </motion.p>

      {/*
        ── Waitlist Form + Social Proof ─────────────────────────────────────
        WaitlistForm handles the email input and success state internally.
        The note below is social proof — update the number as signups grow.
      */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={3}
        className="w-full max-w-md"
      >
        <WaitlistForm />
        {/* TO CHANGE: update the join count and note text */}
        <p
          className="text-center text-xs mt-3"
          style={{ color: COLORS.textMuted }}
        >
          No spam. Unsubscribe anytime. 3,412 already joined.
        </p>
      </motion.div>

      {/*
        ── Scroll Indicator ─────────────────────────────────────────────────
        A fading vertical line that pulses downward to invite scrolling.
        TO REMOVE: delete this entire motion.div block.
      */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-px h-8"
          style={{
            background: `linear-gradient(to bottom, ${COLORS.textMuted}, transparent)`,
          }}
        />
      </motion.div>

    </section>
  );
}
