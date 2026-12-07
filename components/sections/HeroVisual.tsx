"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { EASE } from "@/components/motion/Reveal";
import { ChipContacts, ContactlessGlyph } from "@/components/ui/NfcCard";

/**
 * Cinematic product shot: a studio-lit NFC card on a dark stage.
 * Scroll adds gentle parallax; the pointer adds a few degrees of tilt (desktop only).
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const cardRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [26, 16, 8]);
  const glowOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.4, 1, 0.5]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 20 });
  const tiltX = useSpring(useTransform(py, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 20 });

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative h-[420px] overflow-hidden rounded-[28px] bg-[radial-gradient(60%_70%_at_50%_35%,#2A2A2A_0%,#0E0E0E_55%,#050505_100%)] [perspective:1400px] md:h-[560px] md:rounded-[36px]"
    >
      {/* key light from above */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute left-1/2 top-[-30%] h-[80%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.10),transparent)]"
      />
      {/* thin red light line */}
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-28 w-px bg-gradient-to-b from-brand to-transparent" />

      {/* floor shadow */}
      <div aria-hidden="true" className="absolute bottom-[14%] left-1/2 h-14 w-[70%] max-w-[540px] -translate-x-1/2 rounded-[50%] bg-black/70 blur-[30px]" />

      <div className="absolute inset-0 grid place-items-center">
        <motion.div style={{ y: cardY, rotateX: tiltX }} className="[transform-style:preserve-3d]">
          <motion.div
            role="img"
            aria-label="Aorbyte NFC smart card with an embedded gold chip"
            style={{ rotateX: cardRotateX, rotateY: tiltY, rotateZ: -6 }}
            className="relative flex h-[200px] w-[316px] flex-col justify-between overflow-hidden rounded-[18px] border border-white/[0.08] bg-[linear-gradient(145deg,#1F1F1F_0%,#0B0B0B_60%,#141414_100%)] p-6 shadow-[0_60px_80px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] sm:h-[290px] sm:w-[460px] sm:rounded-[22px] sm:p-8"
          >
            <div className="flex items-start justify-between">
              <ChipContacts className="h-[38px] w-[48px] sm:h-[50px] sm:w-[64px]" />
              <ContactlessGlyph className="size-6 text-white/55 sm:size-8" />
            </div>
            <div className="flex items-end justify-between text-white">
              <span className="text-[18px] font-semibold tracking-[-0.02em] sm:text-[22px]">
                aorbyte<span className="text-brand">.</span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-white/50 sm:text-[11px]">NFC · 13.56 MHz</span>
            </div>

            {/* one-time specular sweep */}
            <motion.span
              aria-hidden="true"
              initial={{ x: "-120%" }}
              animate={{ x: "220%" }}
              transition={{ duration: 2.2, ease: EASE, delay: 1.4 }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.09] to-transparent"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* sparse yellow accent */}
      <span aria-hidden="true" className="absolute bottom-8 right-8 size-1.5 rounded-full bg-sun md:bottom-10 md:right-10" />
      <span aria-hidden="true" className="absolute bottom-8 left-8 font-mono text-[11px] tracking-[0.14em] text-white/40 md:bottom-10 md:left-10">
        CONTACTLESS INFRASTRUCTURE
      </span>
    </div>
  );
}
