import { Building2, GraduationCap, Store, Wallet } from "lucide-react";

const icons = {
  store: Store,
  edu: GraduationCap,
  wallet: Wallet,
  property: Building2,
} as const;

/** A single quiet glyph per product, so each card has its own identity without visual noise. */
export function ProductMotif({ kind }: { kind: keyof typeof icons }) {
  const Icon = icons[kind];
  return (
    <span
      aria-hidden="true"
      className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors duration-500 group-hover:border-brand/40 group-hover:text-brand"
    >
      <Icon className="size-5" strokeWidth={1.5} />
    </span>
  );
}
