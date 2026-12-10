import { iconRegistry } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/content/site";

export function Audience({ content }: { content: SiteContent }) {
  return (
    <section
      aria-labelledby="audience-title"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-32 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(11,90,85,0.55),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-[100%_0_100%_0] bg-[linear-gradient(135deg,rgba(11,90,85,0.28),transparent_65%)]"
      />

      <Container className="relative">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={content.audience.eyebrow}
            title={content.audience.heading}
            titleId="audience-title"
            intro={content.audience.intro}
            tone="dark"
            titleClassName="max-w-[16ch]"
          />
          <Reveal delay={0.1} y={14}>
            <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] text-paper/60 uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-paper/20" />
              {content.audience.note}
            </span>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
          {content.audience.items.map((item, index) => {
            const Icon = iconRegistry[item.icon];

            return (
              <li key={item.title} className="h-full">
                <Reveal delay={0.06 * index} y={22} className="h-full">
                  <article className="group relative flex h-full flex-col rounded-card border border-paper/10 bg-paper/[0.035] p-6 transition-[background-color,border-color,transform] duration-500 ease-brand hover:border-paper/20 hover:bg-paper/[0.06] motion-safe:hover:-translate-y-1 sm:p-7">
                    <div className="flex items-start justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-paper/12 bg-ink/30 text-[#7FE7DB] transition-colors duration-500 group-hover:border-teal-soft/60 group-hover:bg-teal-soft/25">
                        <Icon size={23} />
                      </span>
                      <span className="font-heading text-[11px] tracking-[0.18em] text-paper/55">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-8 font-heading text-h3 text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-paper/55">
                      {item.description}
                    </p>

                    <span aria-hidden="true" className="mt-auto block pt-8">
                      <span className="block h-px w-8 origin-left bg-paper/20 transition-[width,background-color] duration-500 ease-brand group-hover:w-16 group-hover:bg-teal-soft" />
                    </span>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
