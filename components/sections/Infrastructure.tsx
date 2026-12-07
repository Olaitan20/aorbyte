import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InfrastructureDiagram } from "./InfrastructureDiagram";

export function Infrastructure() {
  return (
    <section id="infrastructure" aria-labelledby="infra-title" className="py-28 md:py-40">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Our infrastructure</Eyebrow>
            </Reveal>
            <RevealText
              id="infra-title"
              text="The intelligence behind every interaction."
              className="mt-6 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[60px]"
            />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-[520px] text-[17px] leading-[1.65] text-muted md:text-[18px]">
              Physical technology on one side, software infrastructure on the other. Aorbyte connects them in a
              single stack that carries a tap from the chip all the way to a real-world experience.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 md:mt-24">
          <InfrastructureDiagram />
        </div>
      </Container>
    </section>
  );
}
