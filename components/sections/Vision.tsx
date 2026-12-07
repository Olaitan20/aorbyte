"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EASE, Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Container } from "@/components/ui/Container";

// Cells of the die that "light up" — a quiet hint of a circuit path.
const RED_CELLS = new Set([18, 26, 27, 35, 43, 44, 45]);
const SUN_CELL = 29;

/**
 * The manifesto moment. Always dark, regardless of theme (`dark` class scopes the tokens,
 * `data-nav-dark` tells the floating nav to switch to dark glass over it).
 */
export function Vision() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const chipY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const chipRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <section
      ref={ref}
      data-nav-dark
      aria-labelledby="vision-title"
      className="dark relative overflow-hidden bg-ink py-32 text-white md:py-48"
    >
      {/* Semiconductor die */}
      <motion.div
        aria-hidden="true"
        style={{ y: chipY, rotate: chipRotate }}
        className="pointer-events-none absolute right-[-260px] top-1/2 -mt-[310px] hidden size-[620px] md:block lg:right-[-140px]"
      >
        <div className="grid size-full grid-cols-8 gap-2.5 rounded-[48px] border border-white/[0.08] p-14 shadow-[inset_0_0_80px_rgba(255,255,255,0.03)]">
          {Array.from({ length: 64 }).map((_, i) => {
            const lit = RED_CELLS.has(i) ? "#E32636" : i === SUN_CELL ? "#F5D547" : null;
            return (
              <motion.span
                key={i}
                className="rounded-md border"
                initial={{ borderColor: "rgba(255,255,255,0.1)" }}
                whileInView={lit ? { borderColor: lit } : undefined}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.6 + (lit ? [...RED_CELLS].indexOf(i) * 0.12 : 1) }}
              />
            );
          })}
        </div>
        {/* pins */}
        <div className="absolute inset-x-20 -top-3 flex justify-between">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="h-3 w-1.5 rounded-sm bg-white/10" />
          ))}
        </div>
        <div className="absolute inset-x-20 -bottom-3 flex justify-between">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="h-3 w-1.5 rounded-sm bg-white/10" />
          ))}
        </div>
      </motion.div>

      <Container className="relative">
        <Reveal>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-sun">Our vision</p>
        </Reveal>
        <RevealText
          id="vision-title"
          text="From importing technology to building it here."
          stagger={0.06}
          className="mt-7 max-w-[820px] text-balance text-[44px] font-semibold leading-[1] tracking-[-0.05em] md:text-[80px]"
        />

        <div className="mt-14 flex max-w-[600px] flex-col gap-5 text-[18px] leading-[1.65] text-white/70 md:text-[19px]">
          <Reveal delay={0.1}>
            <p>Africa should not remain a consumer of technology designed entirely elsewhere.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              We want to contribute to the development of the hardware, software, and infrastructure that power
              everyday interactions across the continent.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p>
              Our ambition goes beyond assembling and distributing technology. We want to design it, engineer it,
              and eventually manufacture it.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <p className="max-w-[760px] text-[28px] font-medium leading-[1.2] tracking-[-0.03em] md:text-[36px]">
            One day, Aorbyte chips will be designed and manufactured in Nigeria.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-4 text-[28px] font-medium leading-[1.2] tracking-[-0.03em] text-brand md:text-[36px]">
            No imports. No waiting. No dependence.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="mt-10 text-[17px] text-white/60">Just African innovation, built from the ground up.</p>
        </Reveal>
        <Reveal delay={0.5}>
          <p className="mt-16 max-w-[460px] border-t border-white/10 pt-5 text-[12px] leading-[1.6] text-white/45">
            A long-term ambition. Aorbyte does not manufacture chips in Nigeria today.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
