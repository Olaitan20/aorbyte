import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">404</p>
        <h1 className="mt-4 text-[44px] font-semibold tracking-[-0.04em]">This page doesn’t exist.</h1>
        <div className="mt-8">
          <ButtonLink href="/">Back to Aorbyte</ButtonLink>
        </div>
      </div>
    </main>
  );
}
