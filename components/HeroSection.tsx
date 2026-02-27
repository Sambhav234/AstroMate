"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import StarField from "./StarField";
import AstronautSVG from "./AstronautSVG";


const WELCOME_LETTERS = ["W", "E", "L", "C", "O", "M", "E"];
const ITZFIZZ_LETTERS = ["I", "T", "Z", "F", "I", "Z", "Z"];

const STATS = [
  { number: "58%", label: "Increase in engagement" },
  { number: "23%", label: "Drop in bounce rate"    },
  { number: "40%", label: "Faster load speed"      },
  { number: "27%", label: "Growth in conversions"  },
];


// Letters rise up from below and fade in
const letterVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0  },
};

// Container that staggers its children
const staggerContainer = (staggerTime = 0.06) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: staggerTime,
      delayChildren: 0.1,
    },
  },
});

// Stats rise up and fade in
const statVariants = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0  },
};

// ─── Component ────────────────────────────────────────────────────
export default function HeroSection() {
  // We attach scroll tracking to the hero section itself
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
    // "start start" = when top of hero meets top of viewport
    // "end start"   = when bottom of hero meets top of viewport
  });

  // ── Astronaut scroll transforms ──
  // Each useTransform maps scrollYProgress [0 → 1] to a CSS value range.

  // Raw transform values
  const rawX        = useTransform(scrollYProgress, [0, 1], [0, 230]);
  const rawY        = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const rawRotate   = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const rawScale    = useTransform(scrollYProgress, [0, 1], [1, 0.65]);

  // Apply spring smoothing so the motion feels buttery, not mechanical
  const springConfig = { stiffness: 80, damping: 20 };
  const x      = useSpring(rawX,      springConfig);
  const y      = useSpring(rawY,      springConfig);
  const rotate = useSpring(rawRotate, springConfig);
  const scale  = useSpring(rawScale,  springConfig);

  // ── Headline fade-out on scroll ──
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const headlineY       = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  // ── Stats fade-out on scroll ──
  const statsOpacity = useTransform(scrollYProgress, [0.1, 0.55], [1, 0]);
  const statsY       = useTransform(scrollYProgress, [0.1, 0.55], [0, 40]);

  // ── Glow orb expands and fades ──
  const glowScale   = useTransform(scrollYProgress, [0, 1], [1, 2.8]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative z-10 h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-[70px]"
    >
      {/* ── Star field fixed background ── */}
      <StarField />

      {/* ── Glow orb behind astronaut ── */}
      <motion.div
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[400px] h-[400px] rounded-full pointer-events-none
          bg-[radial-gradient(circle,rgba(125,249,200,0.10)_0%,transparent_70%)]
        "
      />

    
      <motion.div
        style={{ opacity: headlineOpacity, y: headlineY }}
        className="flex items-baseline justify-center flex-wrap gap-[0.45em] mb-6 relative z-10"
      >
        {/* "WELCOME" — white letters */}
        <motion.div
          variants={staggerContainer(0.055)}
          initial="hidden"
          animate="show"
          className="flex gap-[0.45em]"
        >
          {WELCOME_LETTERS.map((char, i) => (
            <motion.span
              key={`w-${i}`}
              variants={letterVariants}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-white leading-none"
              style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.5rem)" }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>

        {/* Gap between words — just an empty spacer */}
        <span className="w-[0.5em]" />

        {/* "ITZFIZZ" — mint accent letters, slightly delayed */}
        <motion.div
          variants={staggerContainer(0.055)}
          initial="hidden"
          animate="show"
          // Wait for WELCOME to finish before ITZFIZZ starts
          transition={{ delayChildren: WELCOME_LETTERS.length * 0.055 + 0.15 }}
          className="flex gap-[0.45em]"
        >
          {ITZFIZZ_LETTERS.map((char, i) => (
            <motion.span
              key={`f-${i}`}
              variants={letterVariants}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-accent leading-none"
              style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.5rem)" }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Tagline ── */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        className="
          text-muted tracking-[0.28em] uppercase mb-10
          text-[clamp(0.72rem,1.4vw,0.88rem)] font-body relative z-10
        "
      >
        Explore beyond the ordinary
      </motion.p>

      {/* ── ASTRONAUT — the scroll-driven hero element ──
          On load: springs in from a shrunken state (scale 0.4 → 1)
          On scroll: drifts right, up, tilts, and shrinks */}
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1,   opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
        // Scroll-driven motion layered on top via style prop
        style={{ x, y, rotate, scale }}
        className="
          relative w-[175px] h-[175px] mx-auto mb-10
          will-change-transform z-10
          [filter:drop-shadow(0_0_30px_rgba(125,249,200,0.3))]
          animate-float
        "
      >
        <AstronautSVG />
      </motion.div>

      {/* ── STATS ── */}
      <motion.div
        style={{ opacity: statsOpacity, y: statsY }}
        className="relative z-10"
      >
        <motion.div
          variants={staggerContainer(0.13)}
          initial="hidden"
          animate="show"
          // Stats appear after astronaut
          transition={{ delayChildren: 2.0 }}
          className="flex flex-wrap justify-center gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-6"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={statVariants}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`
                text-center
                ${i > 0 ? "pl-[clamp(1.5rem,4vw,4rem)] border-l border-border" : ""}
              `}
            >
              <p className="font-display text-gold tracking-wide leading-none"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
                {stat.number}
              </p>
              <p className="text-muted text-[0.74rem] tracking-[0.1em] uppercase mt-1 max-w-[120px] leading-snug font-body">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-muted text-[0.68rem] tracking-[0.25em] uppercase font-body">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-accent to-transparent animate-drip" />
      </motion.div>
    </section>
  );
}
