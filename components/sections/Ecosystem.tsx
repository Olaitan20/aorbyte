import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ArrowNudge, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { abio, products } from "@/lib/content";
import { ProductMotif } from "./ProductMotif";

export function Ecosystem() {
  return (
    <section id="ecosystem" aria-labelledby="ecosystem-title" className="bg-alt py-28 md:py-40">
      <Container>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <Eyebrow>The ecosystem</Eyebrow>
          </Reveal>
          <RevealText
            id="ecosystem-title"
            text="One infrastructure. Endless possibilities."
            className="mt-6 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[60px]"
          />
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.65] text-muted md:text-[18px]">
              Aorbyte Technologies is the parent technology and infrastructure company. Aorbyte builds the
              technology — its products apply that technology to real-world problems.
            </p>
          </Reveal>
        </div>

        {/* Abio.site — the flagship, live platform */}
        <Reveal className="mt-16 md:mt-24" y={40}>
          <article className="group dark grid overflow-hidden rounded-[28px] bg-ink text-white md:grid-cols-2 md:rounded-[36px]">
            <div className="flex flex-col gap-5 p-8 sm:p-12 lg:p-14">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={abio.status} />
                <span className="text-[13px] text-white/60">{abio.category}</span>
              </div>
              <h3 className="text-[44px] font-semibold leading-none tracking-[-0.045em] md:text-[56px]">{abio.name}</h3>
              <p className="max-w-[440px] text-[17px] leading-[1.6] text-white/70">{abio.body}</p>
              <ul className="mt-2 grid gap-x-6 gap-y-3 text-[14px] text-white/80 sm:grid-cols-2">
                {abio.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-[7px] size-1 shrink-0 rounded-full bg-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <ButtonLink href={abio.href} variant="text">
                  Visit Abio.site <ArrowNudge />
                </ButtonLink>
              </div>
            </div>
            <AbioStage />
          </article>
        </Reveal>

        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {products.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <article className="group flex h-full min-h-[300px] flex-col gap-4 rounded-[28px] border border-line bg-surface p-8 transition-[border-color,transform] duration-500 ease-apple hover:-translate-y-1 hover:border-line-strong sm:p-11">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <StatusBadge status={p.status} />
                      <span className="text-[13px] text-muted">{p.category}</span>
                    </div>
                    <ProductMotif kind={p.motif} />
                  </div>
                  <h3 className="mt-2 text-[32px] font-semibold tracking-[-0.04em] md:text-[38px]">{p.name}</h3>
                  <p className="max-w-[440px] text-[16px] leading-[1.6] text-muted">{p.body}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Product visual for Abio: an Acard and an Astand on a lit stage. */
function AbioStage() {
  return (
    <div
      role="img"
      aria-label="An Acard NFC business card and an Astand NFC stand"
      className="relative min-h-[360px] overflow-hidden bg-[radial-gradient(70%_70%_at_50%_50%,#262626,#0A0A0A)] md:min-h-[460px]"
    >
      <div className="absolute bottom-[22%] left-1/2 h-10 w-[60%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-2xl" />
      {/* Astand */}
      <div className="absolute bottom-[24%] right-[14%] flex h-[150px] w-[110px] flex-col items-center justify-between rounded-t-[18px] rounded-b-md bg-[linear-gradient(160deg,#2a2a2a,#121212)] p-4 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
        <span className="text-[11px] font-semibold tracking-[-0.01em] text-white/80">Astand</span>
        <span className="grid size-12 place-items-center rounded-full border border-sun/60">
          <span className="size-6 rounded-full border border-sun/40" />
        </span>
        <span className="text-[9px] text-white/50">Tap here</span>
      </div>
      {/* Acard */}
      <div className="absolute left-[12%] top-[26%] flex h-[150px] w-[236px] -rotate-[8deg] flex-col justify-between rounded-[14px] bg-white p-5 text-ink shadow-[0_40px_60px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-apple group-hover:-rotate-[5deg] sm:h-[180px] sm:w-[284px]">
        <span className="font-semibold tracking-[-0.02em]">Acard</span>
        <span className="flex items-end justify-between">
          <span className="text-[12px] text-[#5c5c5c]">Tap to connect</span>
          <span className="size-6 rounded-full bg-brand" />
        </span>
      </div>
    </div>
  );
}
