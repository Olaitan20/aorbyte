import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ArrowNudge, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { contactHref } from "@/lib/content";

export function FinalCTA() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="py-32 text-center md:py-44">
      <Container>
        <RevealText
          id="cta-title"
          text="Let’s build what’s next."
          className="text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[72px]"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-[620px] text-[17px] leading-[1.65] text-muted md:text-[18px]">
            We are building technology for a more connected, intelligent, and accessible Africa.
          </p>
          <p className="mx-auto mt-4 max-w-[620px] text-[17px] leading-[1.65] text-muted md:text-[18px]">
            Whether you’re an organisation looking for a technology solution, a developer exploring integrations,
            or a potential partner, let’s build something meaningful.
          </p>
        </Reveal>
        <Reveal delay={0.35}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={contactHref} variant="yellow">Talk to Our Team</ButtonLink>
            <ButtonLink href="#ecosystem" variant="ghost">
              Explore Our Ecosystem <ArrowNudge />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
