"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Apple-style deceleration curve used across the site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  /** Animate on mount instead of when scrolled into view (use above the fold). */
  immediate?: boolean;
};

/** Fades and lifts content into place once, when it enters the viewport. */
export function Reveal({ children, className, delay = 0, y = 28, duration = 0.9, immediate }: RevealProps) {
  const target = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: { once: true, margin: "0px 0px -80px 0px" } })}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
