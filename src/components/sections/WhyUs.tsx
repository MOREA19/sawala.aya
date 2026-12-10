import { iconRegistry } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/content/site";

export function WhyUs({ content }: { content: SiteContent }) {
  return (
    <section
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={content.whyUs.eyebrow}
              title={content.whyUs.heading}
              titleId="why-title"
              titleClassName="max-w-[15ch]"
            />

            <Reveal delay={0.14} y={18} className="mt-10">
              <div className="flex items-center gap-4 rounded-full border border-line bg-mist/60 px-5 py-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper text-teal-soft ring-1 ring-line"
                >
                  <iconRegistry.exploration size={20} />
                </span>
                <p className="text-sm leading-snug text-ink/60">{content.whyUs.note}</p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="border-y border-line">
              {content.whyUs.items.map((item, index) => {
                const Icon = iconRegistry[item.icon];

                return (
                  <li key={item.title}>
                    <Reveal delay={0.05 * index} y={16}>
                      <div className="group flex items-start gap-5 border-b border-line py-6 transition-[background-color,padding] duration-500 ease-brand last:border-b-0 hover:bg-mist/50 sm:gap-7 sm:px-4 sm:hover:px-6">
                        <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-mist/70 text-teal-soft transition-[background-color,color,border-color] duration-500 group-hover:border-teal group-hover:bg-teal group-hover:text-mist">
                          <Icon size={21} />
                        </span>

                        <div className="flex-1">
                          <h3 className="font-heading text-[1.2rem] leading-tight tracking-[-0.01em] text-ink sm:text-[1.35rem]">
                            {item.title}
                          </h3>
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/60">
                            {item.description}
                          </p>
                        </div>

                        <span className="pt-1 font-heading text-[11px] tracking-[0.16em] text-ink/60">
                          0{index + 1}
                        </span>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
