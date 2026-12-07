import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ArrowNudge, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative pb-16 pt-36 md:pb-24 md:pt-44">
      <Container className="text-center">
        <Reveal immediate delay={0.15} y={12}>
          <Eyebrow mono>Aorbyte Technologies · Lagos, Nigeria</Eyebrow>
        </Reveal>
        <RevealText
          as="h1"
          id="hero-title"
          immediate
          delay={0.25}
          stagger={0.05}
          text="Building the technology behind Africa’s next digital revolution."
          className="mx-auto mt-5 max-w-[960px] text-balance text-[42px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[56px] lg:text-[76px]"
        />
        <Reveal immediate delay={0.75}>
          <p className="mx-auto mt-7 max-w-[600px] text-pretty text-[17px] leading-[1.6] text-muted md:text-[19px]">
            We build intelligent hardware and software infrastructure that makes digital interactions simpler,
            smarter, and more accessible across Africa.
          </p>
        </Reveal>
        <Reveal immediate delay={0.9}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="#technology" variant="yellow">Explore Our Technology</ButtonLink>
            <ButtonLink href="#about" variant="ghost">
              Discover Aorbyte <ArrowNudge />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>

      <Container className="mt-14 md:mt-20">
        <Reveal immediate delay={0.6} y={40} duration={1.2}>
          <HeroVisual />
        </Reveal>
      </Container>
    </section>
  );
}
