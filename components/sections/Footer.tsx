import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/Container";
import { footerLinks, footerProducts } from "@/lib/content";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line pb-10 pt-16 md:pt-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo className="text-[20px]" />
            <p className="mt-4 max-w-[320px] text-[14px] leading-[1.6] text-muted">
              Building intelligent hardware and software infrastructure for Africa’s digital future.
            </p>
            <p className="mt-4 text-[13px] text-muted">{SITE.location}</p>
            {SITE.socials.length > 0 && (
              <ul className="mt-6 flex gap-5 text-[13px]">
                {SITE.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Company">
            <p className="text-[12px] text-muted">Company</p>
            <ul className="mt-4 flex flex-col gap-3 text-[14px]">
              {footerLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-opacity hover:opacity-70">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products">
            <p className="text-[12px] text-muted">Products</p>
            <ul className="mt-4 flex flex-col gap-3 text-[14px]">
              {footerProducts.map((p) => (
                <li key={p.label}>
                  {p.external ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                      {p.label} <span aria-hidden="true" className="text-muted">↗</span>
                    </a>
                  ) : (
                    <Link href={p.href} className="transition-opacity hover:opacity-70">
                      {p.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[12px] text-muted">
          <span>© 2026 Aorbyte Technologies. All rights reserved.</span>
          <span>Made in Lagos.</span>
        </div>
      </Container>
    </footer>
  );
}
