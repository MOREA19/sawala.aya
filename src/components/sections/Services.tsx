import { iconRegistry } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/content/site";

export function Services({ content }: { content: SiteContent }) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative bg-mist py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={content.services.eyebrow}
            title={content.services.heading}
            titleId="services-title"
          />
          <Reveal delay={0.1} y={14}>
            <p className="max-w-xs text-sm leading-relaxed text-ink/65 lg:text-right">
              {content.services.intro}
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
          {content.services.items.map((service, index) => {
            const Icon = iconRegistry[service.icon];

            return (
              <li key={service.number} className="h-full">
                <Reveal delay={0.06 * index} y={22} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-paper p-6 transition-[transform,box-shadow,border-color] duration-500 ease-brand hover:border-teal/20 hover:shadow-lift motion-safe:hover:-translate-y-1 sm:p-7">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-card bg-[radial-gradient(120%_80%_at_100%_0%,rgba(11,90,85,0.09),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div className="relative flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-mist/60 text-teal-soft transition-[background-color,color,border-color] duration-500 group-hover:border-teal group-hover:bg-teal group-hover:text-mist">
                        <Icon size={23} />
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.18em] text-ink/60">
                        {service.number}
                      </span>
                    </div>

                    <div className="relative mt-8 flex flex-1 flex-col">
                      <h3 className="font-heading text-h3 text-ink">{service.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/60">
                        {service.description}
                      </p>
                    </div>

                    <div className="relative mt-8 flex items-center justify-between border-t border-line/80 pt-4">
                      <span className="text-[10px] font-semibold tracking-[0.18em] text-ink/60 uppercase">
                        {content.services.cardLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-teal-soft/60"
                      />
                    </div>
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
