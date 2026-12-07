"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Respects the OS "reduce motion" setting for every Framer Motion animation on the site. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
