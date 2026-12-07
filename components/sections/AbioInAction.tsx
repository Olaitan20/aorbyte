"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE, Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { abioSteps } from "@/lib/content";

const STEP_MS = 2600;

/**
 * Four-step story of an Acard tap. Plays automatically while in view;
 * each step is also a button so people can scrub through at their own pace.
 */
export function AbioInAction() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.45 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || reduce || paused) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % abioSteps.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [inView, reduce, paused]);

  const select = (i: number) => {
    setStep(i);
    setPaused(true);
  };

  return (
    <section aria-labelledby="abio-title" className="py-28 md:py-40">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow>Abio in action</Eyebrow>
          </Reveal>
          <RevealText
            id="abio-title"
            text="A tap. A connection. A digital experience."
            className="mt-6 text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[460px] text-[17px] leading-[1.65] text-muted">
              Abio.site uses Aorbyte’s card-management infrastructure to connect each Acard to a live digital
              profile — turning a physical card into an interactive identity.
            </p>
          </Reveal>

          <ol className="mt-10 border-b border-line">
            {abioSteps.map((s, i) => {
              const active = i === step;
              return (
                <li key={s} className="border-t border-line">
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={active ? "step" : undefined}
                    className="group relative flex w-full items-start gap-5 py-5 text-left"
                  >
                    <span
                      className={cn(
                        "pt-[3px] font-mono text-[13px] transition-colors duration-500",
                        active ? "text-brand" : "text-muted",
                      )}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "text-[17px] leading-[1.5] transition-colors duration-500 md:text-[18px]",
                        active ? "text-fg" : "text-muted group-hover:text-fg",
                      )}
                    >
                      {s}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="abio-step-bar"
                        className="absolute -top-px left-0 h-px w-full bg-brand"
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <Reveal delay={0.1}>
            <div className="mt-9">
              <ButtonLink href="https://abio.site" variant="inverse">
                Discover Abio
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal y={40}>
          <div
            ref={stageRef}
            role="img"
            aria-label={`Step ${step + 1} of 4: ${abioSteps[step]}`}
            className="relative h-[560px] overflow-hidden rounded-[28px] bg-alt md:h-[620px] md:rounded-[36px]"
          >
            <TapScene step={step} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function TapScene({ step }: { step: number }) {
  const tapped = step >= 1;
  const opened = step >= 2;
  const detailed = step >= 3;

  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      {/* Phone */}
      <div className="relative h-[500px] w-[244px] rounded-[44px] bg-ink p-[10px] shadow-[0_50px_80px_-30px_rgba(0,0,0,0.5)] ring-1 ring-black/10 md:h-[540px] md:w-[264px]">
        <div className="absolute left-1/2 top-[18px] z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-ink" />
        <div className="relative h-full overflow-hidden rounded-[35px] bg-white text-ink">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="flex h-full flex-col items-center justify-center gap-4 bg-[#f7f7f5] px-6 text-center"
              >
                <div className="relative grid size-20 place-items-center">
                  {tapped &&
                    [0, 1, 2].map((r) => (
                      <motion.span
                        key={r}
                        className="absolute inset-0 rounded-full border border-brand"
                        initial={{ scale: 0.6, opacity: 0.7 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 1.4, ease: "easeOut", delay: r * 0.25, repeat: Infinity, repeatDelay: 0.3 }}
                      />
                    ))}
                  <span className="grid size-14 place-items-center rounded-full bg-ink text-white">
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
                      <path d="M6 8.5a5 5 0 0 1 0 7M9.5 6a9 9 0 0 1 0 12M13 3.5a13 13 0 0 1 0 17" />
                    </svg>
                  </span>
                </div>
                <p className="text-[13px] text-[#5c5c5c]">{tapped ? "Reading Acard…" : "Hold an Acard near the phone"}</p>
              </motion.div>
            ) : (
              <motion.div
                key="profile"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="flex h-full flex-col items-center px-5 pb-5 pt-14"
              >
                <div className="size-20 rounded-full bg-[linear-gradient(135deg,#EAEAEA,#d6d6d6)]" />
                <p className="mt-4 text-[18px] font-semibold tracking-[-0.02em]">Your Name</p>
                <p className="text-[12px] text-[#5c5c5c]">Founder · Your Company</p>
                <div className="mt-6 flex w-full flex-col gap-2">
                  {["Save contact", "Website", "LinkedIn", "WhatsApp"].map((label, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={detailed ? { opacity: 1, y: 0 } : { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 10 }}
                      transition={{ duration: 0.5, ease: EASE, delay: detailed ? i * 0.08 : 0 }}
                      className={cn(
                        "rounded-xl py-3 text-center text-[13px]",
                        i === 0 ? "bg-ink text-white" : "bg-[#f7f7f5]",
                      )}
                    >
                      {label}
                    </motion.div>
                  ))}
                </div>
                <p className="mt-auto text-[10px] text-[#5c5c5c]">abio.site</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Acard */}
      <motion.div
        className="absolute flex h-[120px] w-[190px] flex-col justify-between rounded-[12px] bg-brand p-4 text-white shadow-[0_30px_50px_-20px_rgba(0,0,0,0.5)] md:h-[132px] md:w-[210px]"
        initial={false}
        animate={
          tapped
            ? { x: 40, y: -150, rotate: -4, opacity: opened ? 0 : 1, scale: 0.96 }
            : { x: 120, y: 170, rotate: -14, opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.9, ease: EASE }}
      >
        <span className="font-semibold tracking-[-0.02em]">Acard</span>
        <span className="flex items-end justify-between">
          <span className="text-[11px] text-white/80">aorbyte.</span>
          <span className="size-5 rounded-full border border-sun" />
        </span>
      </motion.div>
    </div>
  );
}
