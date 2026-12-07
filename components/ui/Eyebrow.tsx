import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small section label above a headline. */
export function Eyebrow({
  children,
  className,
  mono = false,
}: {
  children: ReactNode;
  className?: string;
  mono?: boolean;
}) {
  return (
    <p
      className={cn(
        mono
          ? "font-mono text-[12px] uppercase tracking-[0.14em] text-muted"
          : "text-sm font-medium text-brand",
        className,
      )}
    >
      {children}
    </p>
  );
}
