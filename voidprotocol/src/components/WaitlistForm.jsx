/**
 * src/components/WaitlistForm.jsx
 * ─────────────────────────────────────────────
 * Email capture form with loading spinner and animated success state.
 *
 * CURRENT BEHAVIOUR: Simulates a 900ms API call then shows success message.
 *
 * TO WIRE UP A REAL EMAIL SERVICE:
 *   Replace the setTimeout block in handleSubmit with a fetch() call.
 *   Popular options:
 *     - Mailchimp:   POST to their subscribe API with your list ID
 *     - ConvertKit:  POST to https://api.convertkit.com/v3/forms/<id>/subscribe
 *     - Loops.so:    POST to https://app.loops.so/api/newsletter-form/<id>
 *     - Custom:      POST to your own serverless function / backend
 *
 *   Example with a custom endpoint:
 *   ─────────────────────────────────────────────────────
 *   const res = await fetch("/api/waitlist", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify({ email }),
 *   });
 *   if (!res.ok) throw new Error("Submission failed");
 *   setSubmitted(true);
 *   ─────────────────────────────────────────────────────
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COLORS } from "../constants/colors";
import { popIn } from "../constants/animations";

export default function WaitlistForm() {
  const [email, setEmail]       = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(""); // stores any submission error message

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError("");

    try {
      /*
       * ── SIMULATED API CALL ──────────────────────────────────────────
       * Replace this setTimeout with a real fetch() to your email service.
       * See the file header comment for examples.
       * ───────────────────────────────────────────────────────────────
       */
      await new Promise((resolve) => setTimeout(resolve, 900));

      setSubmitted(true);
    } catch (err) {
      /* Shows an inline error if the real API call fails */
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {!submitted ? (
          /* ── Form State ─────────────────────────────────────────── */
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onSubmit={handleSubmit}
            className="flex gap-2 w-full"
            noValidate
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              /* TO CHANGE PLACEHOLDER: update the placeholder prop above */
              className="flex-1 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 transition-all"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${COLORS.border}`,
                color: COLORS.textPrimary,
                caretColor: COLORS.accent,
                "--tw-ring-color": COLORS.accent,
              }}
              aria-label="Email address"
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="rounded-xl px-6 py-3 text-sm font-semibold tracking-wide transition-all disabled:opacity-60"
              style={{
                background: COLORS.accent,
                color: "#09090b",
                fontFamily: "'Space Grotesk', sans-serif",
                minWidth: "140px",
              }}
            >
              {loading ? (
                /* Loading state: spinning ring */
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="block w-4 h-4 border-2 border-black border-t-transparent rounded-full"
                  />
                  Joining…
                </span>
              ) : (
                /* Default state: CTA text + arrow icon */
                /* TO CHANGE CTA TEXT: update "Get Early Access" below */
                <span className="flex items-center gap-2">
                  Get Early Access <ArrowRight size={15} />
                </span>
              )}
            </motion.button>
          </motion.form>
        ) : (
          /* ── Success State ──────────────────────────────────────── */
          <motion.div
            key="success"
            variants={popIn}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3 h-[52px] px-5 rounded-xl"
            style={{
              background: "rgba(204,255,0,0.08)",
              border: `1px solid rgba(204,255,0,0.25)`,
            }}
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 size={20} style={{ color: COLORS.accent }} />
            <span className="text-sm font-medium" style={{ color: COLORS.textPrimary }}>
              You're on the list!{" "}
              {/* TO CHANGE SUCCESS MESSAGE: update the span text below */}
              <span style={{ color: COLORS.textMuted }}>We'll reach you at launch.</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline error message — only shown if API call fails */}
      {error && (
        <p className="text-xs mt-2 text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
