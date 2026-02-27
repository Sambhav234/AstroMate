"use client";

import { motion } from "framer-motion";

const links = ["Home", "Work", "About", "Contact"];

export default function Navbar() {
  return (
    // Fade in from top on load
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="
        fixed top-0 left-0 right-0 z-50
        flex items-center justify-between
        px-[5vw] py-5
        border-b border-border
        bg-bg/80 backdrop-blur-xl
      "
    >
      {/* Logo */}
      <span className="font-display text-2xl tracking-[0.2em] text-accent">
        ITZFIZZ
      </span>

      {/* Nav links */}
      <ul className="flex gap-10 list-none">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="
                text-muted text-xs tracking-[0.12em] uppercase
                transition-colors duration-300 hover:text-white
                font-body
              "
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
