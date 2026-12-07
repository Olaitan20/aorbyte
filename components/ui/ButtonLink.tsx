import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "yellow" | "ghost" | "inverse" | "text";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  yellow: "bg-sun text-ink hover:bg-[#ffe66b]",
  ghost: "border border-line-strong text-fg hover:bg-fg/[0.04]",
  inverse: "bg-fg text-bg hover:opacity-90",
  text: "px-0! text-brand",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  size?: "md" | "sm";
};

/** Square-edged link styled as a button. External URLs open in a new tab. */
export function ButtonLink({ href, children, variant = "primary", className, size = "md" }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  const classes = cn(
    "button-link group inline-flex items-center justify-center gap-2 rounded-none font-medium",
    "transition-[background-color,opacity,transform] duration-300 ease-apple active:scale-[0.98]",
    size === "md" ? "min-h-12 px-6 text-[15px]" : "min-h-10 px-4 text-[13px]",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/** Arrow that nudges right when its parent `.group` is hovered. */
export function ArrowNudge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block transition-transform duration-300 ease-apple group-hover:translate-x-1", className)}
    >
      →
    </span>
  );
}
