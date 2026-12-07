import { cn } from "@/lib/cn";

/** Gold contact chip, drawn in CSS so it stays crisp at any size. */
export function ChipContacts({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid grid-cols-3 gap-[2px] rounded-[9px] p-[6px]",
        "bg-[linear-gradient(135deg,#F5D547_0%,#C9A92E_45%,#F2DE8A_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]",
        className,
      )}
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="rounded-[2px] border border-black/25" />
      ))}
    </div>
  );
}

/** Contactless waves glyph. */
export function ContactlessGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M6 8.5a5 5 0 0 1 0 7M9.5 6a9 9 0 0 1 0 12M13 3.5a13 13 0 0 1 0 17" />
    </svg>
  );
}
