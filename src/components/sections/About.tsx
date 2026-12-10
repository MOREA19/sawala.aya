import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/content/site";

function PhilosophyMark() {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <path
        d="M196 22c-58 4-103 42-112 96 55-2 96-40 112-96Z"
        fill="url(#about-leaf)"
      />
      <path
        d="M198 24c-46 24-79 60-96 104"
        stroke="#F4F7F6"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <path
        d="M146 88c-38-8-68 6-86 40 34 10 66-2 86-40Z"
        fill="url(#about-leaf-soft)"
      />
      <defs>
        <linearGradient
          id="about-leaf"
          x1="104"
          y1="52"
          x2="180"
          y2="146"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7FE7DB" stopOpacity="0.5" />
          <stop offset="1" stopColor="#0B5A55" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient
          id="about-leaf-soft"
          x1="80"
          y1="96"
          x2="130"
          y2="152"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0B5A55" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F4F7F6" stopOpacity="0.04" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function About({ content }: { content: SiteContent }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative bg-paper py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={content.about.eyebrow}
              title={content.about.heading}
              titleId="about-title"
              titleClassName="max-w-[12ch]"
            />

            <Reveal delay={0.12} y={22} className="mt-10">
              <figure className="relative overflow-hidden rounded-panel bg-[linear-gradient(150deg,var(--color-teal-soft)_0%,var(--color-teal)_42%,var(--color-forest)_100%)] p-8 text-mist sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-10 h-56 w-56 opacity-90"
                >
                  <PhilosophyMark />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(90%_100%_at_20%_100%,rgba(0,19,15,0.45),transparent_70%)]"
                />

                <div className="relative">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-mist/65 uppercase">
                    {content.about.philosophyLabel}
                  </p>
                  <blockquote className="mt-6 font-heading text-[clamp(1.4rem,2.1vw,1.8rem)] leading-[1.28] tracking-[-0.02em] text-balance text-mist">
                    {content.about.philosophy}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 border-t border-mist/15 pt-5 text-[11px] tracking-[0.18em] text-mist/65 uppercase">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#7FE7DB]"
                    />
                    {content.name}
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-3">
            <div className="max-w-2xl">
              {content.about.paragraphs.map((paragraph, index) => (
                <Reveal
                  key={paragraph}
                  delay={0.06 * index}
                  y={18}
                  className={index > 0 ? "mt-6" : undefined}
                >
                  <p
                    className={
                      index === 0
                        ? "text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.55] text-ink/85"
                        : "text-body-lg text-ink/60"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18} y={18}>
              <div className="mt-12 border-t border-line pt-6">
                <dl className="grid gap-6 sm:grid-cols-3">
                  {content.about.meta.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[10px] font-semibold tracking-[0.2em] text-ink/60 uppercase">
                        {item.label}
                      </dt>
                      <dd className="mt-2 text-sm text-ink/70">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
