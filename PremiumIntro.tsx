import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import littleAngelsLogo from "@/assets/little-angels-logo.webp";

const INTRO_KEY = "little-angels-home-intro-v2";

function LittleAngelsSignature() {
  return (
    <img
      src={littleAngelsLogo}
      alt="Little Angels Kid's Dental Care"
      className="mx-auto mt-5 h-32 w-auto max-w-[86vw] md:h-44 object-contain"
      width={1400}
      height={620}
      decoding="async"
      fetchPriority="high"
    />
  );
}

function Angel({ className = "", delay = 0, duration = 6, x = 0, y = 0 }: { className?: string; delay?: number; duration?: number; x?: number; y?: number }) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      className={className}
      initial={{ opacity: 0, y: 20 + y, x }}
      animate={{ opacity: [0, 1, 1, 0.9], y: [20 + y, y - 10, y, y - 6], x: [x, x + 4, x - 2, x] }}
      transition={{ delay, duration, ease: "easeInOut", times: [0, 0.25, 0.7, 1] }}
      aria-hidden
    >
      <defs>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="oklch(0.95 0.12 95)" stopOpacity="1" />
          <stop offset="100%" stopColor="oklch(0.95 0.12 95)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* halo glow */}
      <circle cx="32" cy="14" r="10" fill="url(#halo)" />
      {/* halo ring */}
      <ellipse cx="32" cy="14" rx="7" ry="2.2" fill="none" stroke="oklch(0.85 0.15 90)" strokeWidth="1.5" />
      {/* head */}
      <circle cx="32" cy="22" r="6" fill="oklch(0.93 0.04 70)" stroke="oklch(0.55 0.08 40)" strokeWidth="0.8" />
      {/* body / robe */}
      <path d="M22 46 Q32 30 42 46 Q38 50 32 50 Q26 50 22 46 Z" fill="white" stroke="oklch(0.75 0.05 240)" strokeWidth="0.8" />
      {/* wings */}
      <path d="M22 36 Q10 30 12 44 Q18 42 22 40 Z" fill="white" stroke="oklch(0.75 0.05 240)" strokeWidth="0.8" />
      <path d="M42 36 Q54 30 52 44 Q46 42 42 40 Z" fill="white" stroke="oklch(0.75 0.05 240)" strokeWidth="0.8" />
      {/* tiny smile */}
      <path d="M30 23 Q32 25 34 23" stroke="oklch(0.45 0.08 30)" strokeWidth="0.7" fill="none" strokeLinecap="round" />
    </motion.svg>
  );
}

function Sparkle({ cx, cy, delay = 0, size = 4 }: { cx: string; cy: string; delay?: number; size?: number }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: cx, top: cy }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
      transition={{ delay, duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
    >
      <svg width={size * 4} height={size * 4} viewBox="0 0 16 16" aria-hidden>
        <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z" fill="oklch(0.92 0.12 95)" />
      </svg>
    </motion.div>
  );
}

export function PremiumIntro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(false);
    }, 2400);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key={INTRO_KEY}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-secondary"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
          onClick={dismiss}
        >
          {/* backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(1200px 600px at 50% 40%, oklch(0.98 0.02 240) 0%, oklch(0.96 0.03 220) 40%, oklch(0.93 0.04 230) 100%)",
            }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <div className="absolute inset-0 bg-grain opacity-40" aria-hidden />

          {/* floating angels */}
          <Angel className="absolute left-[12%] top-[22%] h-16 w-16 md:h-20 md:w-20" delay={0.2} duration={2.6} />
          <Angel className="absolute right-[14%] top-[28%] h-14 w-14 md:h-20 md:w-20" delay={0.5} duration={2.5} />
          <Angel className="absolute left-[22%] bottom-[20%] h-12 w-12 md:h-16 md:w-16" delay={0.7} duration={2.4} />
          <Angel className="absolute right-[20%] bottom-[24%] h-12 w-12 md:h-16 md:w-16" delay={0.4} duration={2.6} />
          <Angel className="absolute left-[44%] top-[10%] h-10 w-10 md:h-14 md:w-14" delay={0.9} duration={2.2} />

          {/* sparkles */}
          <Sparkle cx="20%" cy="40%" delay={0.6} size={3} />
          <Sparkle cx="78%" cy="44%" delay={1.0} size={4} />
          <Sparkle cx="35%" cy="68%" delay={0.4} size={3} />
          <Sparkle cx="62%" cy="20%" delay={0.8} size={3} />
          <Sparkle cx="50%" cy="75%" delay={1.2} size={4} />

          {/* center wordmark */}
          <motion.div
            className="relative z-10 px-6 text-center"
            initial={false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="mx-auto mb-5 h-px w-16 bg-deep/30"
              initial={false}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            />
            <p className="font-display text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Welcome to
            </p>
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <LittleAngelsSignature />
            </motion.div>
            <p className="mt-4 text-sm text-muted-foreground md:text-base">
              Pediatric &amp; Family Dental Clinic · Bharuch
            </p>
            <motion.div
              className="mx-auto mt-6 h-px w-16 bg-deep/30"
              initial={false}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PremiumIntro;