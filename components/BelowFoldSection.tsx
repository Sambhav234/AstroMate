"use client";

import { motion } from "framer-motion";

interface BelowFoldSectionProps {
  label: string;
  title: string;
  body: string;
}

export default function BelowFoldSection({ label, title, body }: BelowFoldSectionProps) {
  return (
 
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="
        relative z-10 min-h-screen
        flex flex-col items-center justify-center
        text-center px-6 py-24
        border-t border-border
      "
    >
      {/* Section label */}
      <p className="text-accent text-[0.72rem] tracking-[0.35em] uppercase mb-4 font-body">
        {label}
      </p>

      {/* Section title */}
      <h2
        className="font-display text-white leading-tight max-w-[700px]"
        style={{ fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)", letterSpacing: "0.06em" }}
      >
        {title}
      </h2>

      {/* Body text */}
      <p className="text-muted text-[0.92rem] leading-relaxed max-w-[460px] mt-6 font-body">
        {body}
      </p>
    </motion.section>
  );
}
