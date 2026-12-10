import { iconRegistry } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/content/site";

export function Process({ content }: { content: SiteContent }) {
  return (
    <section
      aria-labelledby="process-title"
      className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-32 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(11,90,85,0.06),transparent_68%)]"
      />

      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={content.process.eyebrow}
            title={content.process.heading}
            titleId="process-title"
            titleClassName="max-w-[14ch]"
          />
          <Reveal delay={0.1} y={14}>
            <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] text-ink/60 uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-line" />
              {content.process.note}
            </span>
          </Reveal>
        </div>

        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {content.process.steps.map((step, index) => {
            const Icon = iconRegistry[step.icon];

            return (
              <li key={step.number}>
                <Reveal delay={0.08 * index} y={22}>
                  <div className="group relative border-t border-line pt-6">
                    <span
                      aria-hidden="true"
                      className="absolute -top-[3.5px] left-0 h-[7px] w-[7px] rounded-full bg-teal-soft transition-transform duration-500 ease-brand group-hover:scale-150"
                    />

                    <div className="flex items-center justify-between">
                      <span className="font-heading text-[13px] tracking-[0.16em] text-ink/60">
                        {step.number}
                      </span>
                      <Icon
                        size={22}
                        className="text-teal-soft/70 transition-colors duration-500 group-hover:text-teal"
                      />
                    </div>

                    <h3 className="mt-8 font-heading text-h3 text-ink">{step.title}</h3>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/60">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
