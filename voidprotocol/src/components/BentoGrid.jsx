/**
 * src/components/BentoGrid.jsx
 * ─────────────────────────────────────────────
 * Asymmetric bento-style grid of protocol feature cards.
 *
 * GRID LAYOUT (desktop, lg breakpoint, 4-column grid):
 * ┌─────────────────────────┬────────────┬────────────┐
 * │  Card 1: POL Engine     │  Card 2:   │  Card 3:   │
 * │  (2 cols × 2 rows)      │  CrossChain│  Tokenomics│
 * │                         ├────────────┴────────────┤
 * │                         │  Card 4: Security (2×1) │
 * ├─────────────────────────┴─────────────────────────┤
 * │         Card 5: Governance (2 cols × 1 row)       │
 * └───────────────────────────────────────────────────┘
 *
 * TO ADD A CARD:
 *   1. Import a new icon from lucide-react at the top of this file
 *   2. Add a <BentoCard> below with your content
 *   3. Use `className="lg:col-span-2"` to span 2 columns
 *
 * TO REMOVE A CARD: delete the <BentoCard> block. Other cards will reflow.
 *
 * TO CHANGE SECTION HEADER: update "Protocol Architecture" and
 *   "Built different. At every layer." text below.
 */

import { motion } from "framer-motion";
import { Zap, Shield, BarChart3, Layers, Globe } from "lucide-react";
import { COLORS } from "../constants/colors";
import { fadeUp } from "../constants/animations";
import BentoCard from "./BentoCard";

export default function BentoGrid() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">

      {/* ── Section Header ── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-12 flex flex-col gap-3"
      >
        {/* Eyebrow label — small uppercase text above the heading */}
        {/* TO CHANGE: update "Protocol Architecture" */}
        <span
          className="text-xs font-semibold tracking-[0.2em] uppercase"
          style={{ color: COLORS.accent }}
        >
          Protocol Architecture
        </span>

        {/* Section heading */}
        {/* TO CHANGE: update "Built different." and "At every layer." */}
        <h2
          className="text-3xl sm:text-4xl font-black leading-tight max-w-lg"
          style={{ color: COLORS.textPrimary, fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Built different.{" "}
          <span style={{ color: COLORS.textMuted }}>At every layer.</span>
        </h2>
      </motion.div>

      {/*
        ── Bento Grid Container ─────────────────────────────────────────────
        Responsive grid:
          Mobile  (default) → 1 column
          Tablet  (md:)     → 2 columns
          Desktop (lg:)     → 4 columns

        auto-rows-[minmax(180px,auto)] sets minimum card height to 180px
        but allows cards to grow if content is taller.

        TO CHANGE MINIMUM CARD HEIGHT: update the 180px value.
        TO CHANGE GAP BETWEEN CARDS: update gap-4 (16px). Use gap-6 for 24px.
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">

        {/*
          ── CARD 1: Protocol-Owned Liquidity (Featured: 2 cols × 2 rows) ──
          This is the "hero" bento card — the largest on desktop.
          lg:col-span-2 = spans 2 of the 4 grid columns
          lg:row-span-2 = spans 2 row tracks
        */}
        <BentoCard
          icon={Zap}
          title="Protocol-Owned Liquidity Engine"
          accentColor={COLORS.accent}
          className="lg:col-span-2 lg:row-span-2"
          delay={0}
          description="Unlike traditional DeFi protocols that rent liquidity at punishing APY costs, VoidProtocol's treasury permanently acquires LP positions. Every swap fee compounds directly into protocol equity — creating an exponential flywheel immune to liquidity crises."
        >
          {/*
            Stat mini-grid inside the featured card.
            TO UPDATE STATS: change the label and value strings in the array.
            TO ADD A STAT: add another { label, value } object to the array.
          */}
          <div className="mt-auto grid grid-cols-2 gap-3">
            {[
              { label: "POL Ratio",    value: "94.3%" },
              { label: "Treasury TVL", value: "$42M"  },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl p-3"
                style={{
                  background: "rgba(204,255,0,0.05)",
                  border: "1px solid rgba(204,255,0,0.1)",
                }}
              >
                <div
                  className="text-xl font-black"
                  style={{ color: COLORS.accent, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {value}
                </div>
                <div className="text-xs" style={{ color: COLORS.textMuted }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* ── CARD 2: Cross-Chain (1 col × 1 row) ── */}
        <BentoCard
          icon={Globe}
          title="Cross-Chain by Default"
          accentColor={COLORS.teal}
          className="lg:col-span-1"
          delay={1}
          description="Atomic swaps across 12+ EVM chains with unified liquidity. No bridges. No wrapped assets. Just native execution."
        />

        {/* ── CARD 3: Deflationary Tokenomics (1 col × 1 row) ── */}
        <BentoCard
          icon={BarChart3}
          title="Deflationary Token Model"
          accentColor={COLORS.peach}
          className="lg:col-span-1"
          delay={2}
          description="2% of every protocol fee is used to buy back and burn $VOID tokens. Supply decreases as usage grows."
        >
          {/*
            Live burn ticker tag.
            TO UPDATE: change the number and token symbol.
            TO REMOVE: delete this child div.
          */}
          <div
            className="mt-auto px-3 py-2 rounded-lg text-xs font-mono"
            style={{ background: "rgba(255,122,89,0.08)", color: COLORS.peach }}
          >
            🔥 12,840,000 $VOID burned to date
          </div>
        </BentoCard>

        {/* ── CARD 4: Security Audits (2 cols × 1 row) ── */}
        <BentoCard
          icon={Shield}
          title="Audited. Immutable. Trustless."
          accentColor={COLORS.teal}
          className="lg:col-span-2"
          delay={3}
          description="Three independent security audits by Trail of Bits, Spearbit, and Code4rena. Zero admin keys. Governance-locked upgrade paths. The protocol runs itself."
        >
          {/*
            Audit firm badge list.
            TO ADD/REMOVE AUDITORS: update the array of firm name strings.
          */}
          <div className="flex flex-wrap gap-2 mt-auto">
            {["Trail of Bits", "Spearbit", "Code4rena"].map((firm) => (
              <span
                key={firm}
                className="text-xs px-2.5 py-1 rounded-full"
                style={{
                  background: "rgba(0,240,255,0.07)",
                  border: "1px solid rgba(0,240,255,0.15)",
                  color: COLORS.teal,
                }}
              >
                ✓ {firm}
              </span>
            ))}
          </div>
        </BentoCard>

        {/* ── CARD 5: On-Chain Governance (2 cols × 1 row) ── */}
        <BentoCard
          icon={Layers}
          title="On-Chain Governance v2"
          accentColor={COLORS.accent}
          className="lg:col-span-2"
          delay={4}
          description="Vote with veVOID — time-locked governance tokens that give holders boosted yield and protocol fee rights. Aligned incentives between users, LPs, and the DAO."
        />

      </div>
    </section>
  );
}
