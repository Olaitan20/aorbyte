import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { capabilities } from "@/lib/content";

/**
 * Editorial index rather than feature cards: a sticky statement on the left,
 * a numbered list of capabilities on the right that responds to hover.
 */
export function Capabilities() {
  return (
    <section id="technology" aria-labelledby="capabilities-title" className="bg-alt py-28 md:py-40">
      <Container className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>Our capabilities</Eyebrow>
          </Reveal>
          <RevealText
            id="capabilities-title"
            text="Where hardware meets intelligence."
            className="mt-6 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[60px]"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-[420px] text-[17px] leading-[1.65] text-muted md:text-[18px]">
              Six capabilities, one stack. Each works on its own — and each is stronger together, running on the
              same hardware and software infrastructure.
            </p>
          </Reveal>
        </div>

        <ol className="border-b border-line">
          {capabilities.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={i * 0.06} y={20}>
                <div className="group grid grid-cols-[48px_1fr] gap-x-4 gap-y-3 border-t border-line py-8 transition-colors duration-500 md:grid-cols-[64px_1fr_28px] md:py-10">
                  <span className="pt-2 font-mono text-[13px] text-muted transition-colors duration-500 group-hover:text-brand">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-[26px] font-medium leading-[1.1] tracking-[-0.03em] transition-transform duration-500 ease-apple group-hover:translate-x-1.5 md:text-[34px]">
                      {c.title}
                    </h3>
                    <p className="mt-3 max-w-[480px] text-[16px] leading-[1.6] text-muted">{c.body}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden pt-2 text-[20px] text-line-strong transition-[color,transform] duration-500 ease-apple group-hover:translate-x-1 group-hover:text-brand md:block"
                  >
                    →
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
