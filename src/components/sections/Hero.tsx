import { iconRegistry } from "@/components/icons";
import { HeroArt } from "@/components/sections/HeroArt";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import type { SiteContent } from "@/content/site";

const ArrowUpRight = iconRegistry.arrowUpRight;

export function Hero({ content }: { content: SiteContent }) {
  const [brandPrimary, brandSecondary] = content.hero.title.split(".");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-mist pt-[72px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(11,90,85,0.14),rgba(11,90,85,0)_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[72px] hidden h-px bg-line/70 lg:block"
      />

      <Container className="relative pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
        <Reveal y={16}>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Badge>{content.hero.eyebrow}</Badge>
            <span className="text-[11px] tracking-[0.2em] text-ink/60 uppercase">
              {content.hero.note}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.06} y={24}>
          <h1
            id="hero-title"
            className="mt-8 font-heading text-display font-medium text-ink sm:mt-10"
          >
            {brandPrimary}
            <span className="text-teal-soft">.</span>
            {brandSecondary}
          </h1>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <Reveal delay={0.12} y={20}>
                <p className="max-w-md font-heading text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] tracking-[-0.02em] text-ink">
                  {content.hero.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.18} y={20}>
                <p className="mt-6 max-w-md text-body-lg text-ink/65">
                  {content.hero.body}
                </p>
              </Reveal>

              <Reveal delay={0.24} y={20}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Button href="#works" size="lg">
                    {content.hero.primaryCta}
                    <ArrowUpRight size={18} />
                  </Button>
                  <Button href="#contact" variant="secondary" size="lg">
                    {content.hero.secondaryCta}
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.3} y={16}>
              <div className="border-t border-line pt-5">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-ink/60 uppercase">
                  {content.hero.exploreLabel}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {content.hero.disciplines.map((discipline) => (
                    <li
                      key={discipline}
                      className="flex items-center gap-2 text-[13px] text-ink/60"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-teal-soft/70"
                      />
                      {discipline}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={28} className="lg:col-span-7">
            <HeroArt />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
