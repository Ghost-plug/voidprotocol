/**
 * src/constants/colors.js
 * ─────────────────────────────────────────────
 * Single source of truth for the design system's color palette.
 *
 * HOW TO REBRAND:
 *   Change the hex/rgba values here and the entire site updates.
 *   Also update the matching values in tailwind.config.js → theme.extend.colors
 *   if you want to use them as Tailwind utility classes.
 *
 * NAMING CONVENTION:
 *   bg         → page/surface backgrounds
 *   accent     → primary CTA (buttons, highlights, key stats)
 *   peach      → secondary accent (warm hover glows, tags)
 *   teal       → tertiary accent (cool glows, borders, badges)
 *   textPrimary → headings and body copy
 *   textMuted  → secondary text, placeholders, labels
 */

export const COLORS = {
  /* ── Backgrounds ── */
  bg: "#09090b",                        // "Void Obsidian" — main page background
  bgDeep: "#111115",                    // slightly lighter, used in gradient end-stop
  bgCard: "rgba(255,255,255,0.03)",     // glassmorphism card surface

  /* ── Borders ── */
  border: "rgba(255,255,255,0.07)",     // ultra-thin card/nav borders

  /* ── Accent Colors ── */
  accent: "#ccff00",   // "Acid Chartreuse" — primary: buttons, active states, key metrics
  peach:  "#ff7a59",   // "Electric Peach"  — secondary: warm glow, burn tags
  teal:   "#00f0ff",   // "Bioluminescent Teal" — tertiary: cool glow, audit badges

  /* ── Typography ── */
  textPrimary: "#f4f4f5",  // near-white — headings, card titles, nav
  textMuted:   "#71717a",  // zinc-500 — subtitles, descriptions, placeholders
};
