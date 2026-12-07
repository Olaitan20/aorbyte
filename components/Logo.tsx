import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({ className, markOnly = false }: { className?: string; markOnly?: boolean }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src="/images/A.Bio.png"
        alt={markOnly ? "" : "A.Bio"}
        width={40}
        height={40}
        priority
        className="h-10 w-10 shrink-0 object-contain"
        aria-hidden={markOnly ? true : undefined}
      />
      {markOnly && <span className="sr-only">A.Bio</span>}
    </span>
  );
}
