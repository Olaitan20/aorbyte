import { cn } from "@/lib/cn";
import type { ProductStatus } from "@/lib/content";

/** Honest availability label — never present in-development products as launched. */
export function StatusBadge({ status }: { status: ProductStatus }) {
  const live = status === "Live" || status === "Available";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium",
        live ? "border-line text-fg" : "border-dashed border-line-strong text-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", live ? "bg-sun" : "bg-transparent ring-1 ring-current")}
      />
      {status}
    </span>
  );
}
