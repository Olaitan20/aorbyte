import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const paragraphs = [
  "Aorbyte Technologies operates at the intersection of hardware, software, and digital infrastructure.",
  "We develop practical solutions that improve how people, businesses, and institutions interact with technology.",
  "From contactless identity to intelligent access systems, we are building the foundation for a more connected Africa.",
];

export function Intro() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-28 md:py-40">
      <Container>
        <Reveal>
          <Eyebrow>About Aorbyte</Eyebrow>
        </Reveal>
        <RevealText
          id="about-title"
          text="We build technology that moves things forward."
          className="mt-6 max-w-[900px] text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[60px]"
        />
        <div className="mt-14 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-12">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.12}>
              <div className="border-t border-line pt-6">
                <span className="font-mono text-[12px] text-muted">0{i + 1}</span>
                <p className="mt-4 text-pretty text-[17px] leading-[1.65] text-muted md:text-[18px]">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
