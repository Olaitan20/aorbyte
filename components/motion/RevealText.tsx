"use client";

import { motion } from "framer-motion";
import { EASE } from "./Reveal";

type RevealTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
};

/**
 * Headline reveal: each word rises from behind a mask, staggered.
 * The full sentence stays in the DOM, so screen readers and search engines read it normally.
 */
export function RevealText({
  text,
  as: Tag = "h2",
  id,
  className,
  delay = 0,
  stagger = 0.045,
  immediate,
}: RevealTextProps) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "105%", opacity: 0 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, margin: "0px 0px -60px 0px" },
                })}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
