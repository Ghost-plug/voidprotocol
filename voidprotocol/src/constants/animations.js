/**
 * src/constants/animations.js
 * ─────────────────────────────────────────────
 * Shared Framer Motion animation variants used across components.
 * Centralising them here keeps animation behaviour consistent
 * and makes tweaks easy — change once, updates everywhere.
 *
 * USAGE in a component:
 *   import { fadeUp } from "../constants/animations";
 *   <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
 *
 * The `custom` prop passes a stagger index — each 0.1s later per step.
 * Pass custom={0}, custom={1}, custom={2} etc. for sequential reveals.
 */

/**
 * fadeUp — slides elements up from y:32 while fading in.
 * Used for: hero text, section headers, bento cards on scroll enter.
 *
 * TO ADJUST SPEED: change `duration` (seconds).
 * TO ADJUST DISTANCE: change the `y: 32` value (pixels).
 * TO ADJUST STAGGER DELAY: change `i * 0.1` (seconds per step).
 */
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1], // custom cubic-bezier — smooth overshoot
    },
  }),
};

/**
 * popIn — scales up from 80% with a spring bounce.
 * Used for: the waitlist success confirmation message.
 *
 * TO ADJUST BOUNCINESS: increase `stiffness`, decrease `damping`.
 * TO MAKE IT LESS BOUNCY: decrease `stiffness`, increase `damping`.
 */
export const popIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 22,
    },
  },
};

/**
 * navSlide — drops the nav in from above on page load.
 * Used for: FloatingNav header.
 */
export const navSlide = {
  initial: { y: -24, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};
