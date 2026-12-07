"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { contactHref, navLinks } from "@/lib/content";
import { Logo } from "./Logo";
import { EASE } from "./motion/Reveal";
import { ThemeToggle } from "./ThemeToggle";

/** The y-position (px) at which we check what's underneath the floating bar. */
const PROBE_Y = 44;

/**
 * Floating glass navigation.
 * - Tightens and gains a soft shadow once the page scrolls.
 * - Switches to dark glass while it floats over any section marked `data-nav-dark`
 *   (e.g. the always-dark Vision section), whatever the site theme.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const darkSections = document.querySelectorAll<HTMLElement>("[data-nav-dark]");
      let isOver = false;
      darkSections.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= PROBE_Y && r.bottom >= PROBE_Y) isOver = true;
      });
      setOverDark(isOver);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-500 ease-apple md:px-4",
        scrolled ? "pt-3" : "pt-5",
        overDark && "dark",
      )}
    >
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-[1040px] items-center justify-between gap-4  border border-line bg-nav text-fg",
          "backdrop-blur-xl backdrop-saturate-150 transition-[box-shadow,padding,background-color,border-color] duration-500 ease-apple",
          scrolled ? "py-1.5 pl-5 pr-1.5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.25)]" : "py-2 pl-5 pr-2 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.12)]",
        )}
      >
        <Link href="#home" aria-label="Aorbyte Technologies — home" className="text-[17px]" onClick={close}>
          <Logo />
        </Link>

        <ul className="hidden items-center gap-7 text-[13px] text-muted md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors duration-300 hover:text-fg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={contactHref}
            className="button-cta hidden min-h-10 items-center rounded-none bg-sun px-4 text-[13px] font-medium text-ink transition-colors duration-300 hover:bg-[#ffe66b] sm:inline-flex"
          >
            Contact Us
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-none text-fg transition-colors hover:bg-fg/[0.06] md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mx-auto mt-2 max-w-[1040px] origin-top overflow-hidden rounded-[28px] border border-line bg-nav p-3 text-fg shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150 md:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    href={l.href}
                    onClick={close}
                    className="flex min-h-12 items-center rounded-none px-4 text-[17px] font-medium tracking-[-0.01em] transition-colors hover:bg-fg/[0.05]"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link
              href={contactHref}
              onClick={close}
              className="button-cta mt-2 flex min-h-12 items-center justify-center rounded-none bg-sun text-[15px] font-medium text-ink"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
