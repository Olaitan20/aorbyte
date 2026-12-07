import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { industries } from "@/lib/content";

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="bg-alt py-28 md:py-40">
      <Container>
        <Reveal>
          <Eyebrow>Industries</Eyebrow>
        </Reveal>
        <RevealText
          id="industries-title"
          text="Technology built for real-world applications."
          className="mt-6 max-w-[780px] text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[60px]"
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.name} className="bg-alt">
              <Reveal delay={(i % 3) * 0.08} y={16} className="h-full">
                <div className="group flex h-full min-h-[220px] flex-col gap-4 p-8 transition-colors duration-500 hover:bg-surface md:p-10">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-[3px] w-7 transition-[width] duration-500 ease-apple group-hover:w-12",
                      i % 3 === 1 ? "bg-sun" : "bg-brand",
                    )}
                  />
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{ind.name}</h3>
                  <p className="text-[15px] leading-[1.6] text-muted">{ind.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
