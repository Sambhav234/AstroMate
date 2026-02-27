"use client";

import { useMemo } from "react";

// Each star gets randomised position, size, and animation timing
interface Star {
  id: number;
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  opacity: string;
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left:     `${Math.random() * 100}vw`,
    top:      `${Math.random() * 100}vh`,
    size:     `${(1 + Math.random() * 2).toFixed(1)}px`,
    duration: `${(2 + Math.random() * 4).toFixed(1)}s`,
    delay:    `${(Math.random() * 6).toFixed(1)}s`,
    opacity:  `${(0.3 + Math.random() * 0.65).toFixed(2)}`,
  }));
}

export default function StarField() {
  // useMemo so the stars don't regenerate on every render
  const stars = useMemo(() => generateStars(130), []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left:            star.left,
            top:             star.top,
            width:           star.size,
            height:          star.size,
            animationDuration:        star.duration,
            animationDelay:           star.delay,
            "--tw-opacity":           star.opacity,
            // hack to get variable opacity into the keyframe
            opacity:                  0,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
