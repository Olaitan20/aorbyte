"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EASE } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { infrastructureLayers, type Layer } from "@/lib/content";

const STEP = 0.32; // seconds between layers

const toneClass: Record<Layer["tone"], string> = {
  physical: "text-brand",
  digital: "text-gold-text",
  world: "text-muted",
};

/**
 * Layered architecture diagram. Layers reveal top-to-bottom, connectors draw between them,
 * then a single signal travels down the stack — like a tap moving through the system.
 */
export function InfrastructureDiagram() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -120px 0px" });
  const total = infrastructureLayers.length;

  return (
    <div className="relative">
      {/* side legend (desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-10 top-0 hidden h-full xl:block">
        <div className="flex h-full flex-col justify-between py-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted [writing-mode:vertical-rl]">
          <span className="rotate-180">Physical</span>
          <span className="rotate-180">Digital</span>
        </div>
      </div>

      <ol ref={ref} aria-label="Aorbyte technology stack, from hardware to applications" className="flex flex-col">
        {infrastructureLayers.map((layer, i) => (
          <li key={layer.name} className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, ease: EASE, delay: i * STEP }}
              className="group grid w-full gap-5 rounded-[20px] border border-line bg-surface p-6 transition-colors duration-500 hover:border-line-strong md:grid-cols-[260px_1fr] md:items-center md:gap-8 md:p-7"
            >
              <div>
                <p className={cn("font-mono text-[11px] uppercase tracking-[0.12em]", toneClass[layer.tone])}>{layer.tag}</p>
                <h3 className="mt-2 text-[21px] font-semibold tracking-[-0.02em]">{layer.name}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-muted">{layer.body}</p>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {layer.nodes.map((node, j) => (
                  <motion.li
                    key={node}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={inView ? { opacity: 1, scale: 1 } : undefined}
                    transition={{ duration: 0.5, ease: EASE, delay: i * STEP + 0.25 + j * 0.06 }}
                    className="rounded-xl border border-line bg-bg px-4 py-2.5 text-[14px] transition-colors duration-300 group-hover:border-line-strong"
                  >
                    {node}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {i < total - 1 && (
              <div aria-hidden="true" className="relative flex h-14 w-px flex-col items-center">
                <motion.span
                  initial={{ scaleY: 0 }}
                  animate={inView ? { scaleY: 1 } : undefined}
                  transition={{ duration: 0.5, ease: EASE, delay: i * STEP + 0.35 }}
                  className="h-full w-px origin-top bg-gradient-to-b from-line-strong to-brand"
                />
                {/* travelling signal */}
                <motion.span
                  initial={{ top: "0%", opacity: 0 }}
                  animate={inView ? { top: ["0%", "100%"], opacity: [0, 1, 0] } : undefined}
                  transition={{
                    duration: 0.55,
                    ease: "easeInOut",
                    delay: total * STEP + 0.4 + i * 0.5,
                    repeat: 2,
                    repeatDelay: total * 0.5 + 2,
                  }}
                  className="absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_12px_2px_rgba(227,38,54,0.6)]"
                />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
