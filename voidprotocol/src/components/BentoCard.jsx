/**
 * src/components/BentoCard.jsx
 * ─────────────────────────────────────────────
 * Reusable glassmorphism card with icon, title, description, hover glow,
 * and scroll-triggered fade-up reveal animation.
 *
 * PROPS:
 *   icon        {Component}  — Lucide icon component (e.g. Zap, Shield)
 *   title       {string}     — Bold card heading
 *   description {string}     — Short body copy
 *   accentColor {string}     — Hex colour for the icon, glow, and border hover
 *   className   {string}     — Extra Tailwind classes (e.g. "lg:col-span-2")
 *   delay       {number}     — Stagger index for the scroll-reveal animation
 *   children    {ReactNode}  — Optional extra content (stats, tags, tickers)
 *
 * ADDING A NEW CARD:
 *   1. Import a Lucide icon at the top of BentoGrid.jsx
 *   2. Add a <BentoCard> with your chosen props
 *   3. Use className="lg:col-span-2" to make it wide, "lg:row-span-2" for tall
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp } from "../constants/animations";
import { COLORS } from "../constants/colors";

export default function BentoCard({
  icon: Icon,
  title,
  description,
  accentColor,
  className = "",
  children,
  delay = 0,
}) {
  /* Trigger the animation only once when the card enters the viewport */
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,       // animate once, no re-trigger on scroll back up
    margin: "-60px",  // starts 60px before the card fully enters the viewport
  });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delay}
      whileHover={{
        scale: 1.015,
        /*
         * Hover glow effect: a blurred outer shadow + a 1px accent border.
         * The colour comes from the card's accentColor prop.
         * '22' and '44' are hex opacity values (13% and 27%).
         * TO ADJUST GLOW INTENSITY: change '22' to a higher hex value (e.g. '44').
         */
        boxShadow: `0 0 32px ${accentColor}22, 0 0 0 1px ${accentColor}44`,
      }}
      transition={{ duration: 0.25 }}
      className={`relative rounded-2xl p-6 flex flex-col gap-4 overflow-hidden cursor-default ${className}`}
      style={{
        background: COLORS.bgCard,
        border: `1px solid ${COLORS.border}`,
        backdropFilter: "blur(12px)",
      }}
    >
      {/*
        Corner glow: a blurred circle positioned behind the top-right corner.
        Colour inherits from accentColor. opacity-20 keeps it subtle.
        TO REMOVE: delete this div.
      */}
      <div
        className="pointer-events-none absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-20"
        style={{ background: accentColor }}
        aria-hidden="true"
      />

      {/*
        Icon container: tinted background square with rounded corners.
        Background and border colours are derived from accentColor + low opacity.
        '14' = 8% opacity, '22' = 13% opacity (hex alpha values).
      */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: `${accentColor}14`,
          border: `1px solid ${accentColor}22`,
        }}
      >
        <Icon size={18} style={{ color: accentColor }} aria-hidden="true" />
      </div>

      {/* Card text content */}
      <div className="flex flex-col gap-2">
        <h3
          className="text-base font-semibold leading-tight"
          style={{ color: COLORS.textPrimary, fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: COLORS.textMuted }}>
          {description}
        </p>
      </div>

      {/*
        Optional slot for extra content:
        - Stat grids (see Card 1 in BentoGrid.jsx)
        - Burn tickers (see Card 3)
        - Audit badge lists (see Card 4)
        Rendered below the description, pushed to the bottom of the card via flex.
      */}
      {children}
    </motion.div>
  );
}
