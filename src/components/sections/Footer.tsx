import { iconRegistry } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { CopyrightYear } from "@/components/ui/CopyrightYear";
import { Logo } from "@/components/ui/Logo";
import type { SiteContent } from "@/content/site";

const ArrowUpRight = iconRegistry.arrowUpRight;

export function Footer({ content }: { content: SiteContent }) {
  const [copyrightBeforeYear, copyrightAfterYear] =
    content.footer.copyrightTemplate.split("{year}");

  return (
    <footer className="relative overflow-hidden bg-ink text-mist">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(127,231,219,0.35),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-40 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(11,90,85,0.3),transparent_70%)]"
      />

      <Container className="relative py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a
              href="#home"
              aria-label={content.ui.logoHome}
              className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              <Logo variant="dark" />
            </a>
            <p className="mt-6 max-w-xs font-heading text-[clamp(1.2rem,1.8vw,1.5rem)] leading-snug tracking-[-0.02em] text-mist/85">
              {content.tagline}
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-mist/60">
              {content.role}. {content.footer.description}
            </p>
          </div>

          <nav aria-label={content.ui.footerNav} className="lg:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-mist/60 uppercase">
              {content.footer.navigationLabel}
            </p>
            <ul className="mt-5 space-y-3">
              {content.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="link-underline text-sm text-mist/65 transition-colors duration-300 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-mist/60 uppercase">
              {content.footer.connectLabel}
            </p>

            <a
              href={`mailto:${content.email}`}
              className="mt-5 inline-block link-underline text-sm text-mist/80 transition-colors duration-300 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {content.email}
            </a>

            <ul className="mt-6 flex flex-wrap gap-2">
              {content.socials.map((social) => {
                const Icon = iconRegistry[social.icon];
                const isExternal = social.href.startsWith("http");

                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={
                        isExternal
                          ? `${social.label} (${content.ui.opensInNewTab})`
                          : social.label
                      }
                      className="inline-flex h-11 items-center gap-2.5 rounded-full border border-paper/12 px-4 text-[12px] text-mist/60 transition-[background-color,color,border-color] duration-300 hover:border-paper/25 hover:bg-paper/[0.06] hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                    >
                      <Icon size={17} />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="#contact"
              className="group mt-7 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-mist/60 uppercase transition-colors duration-300 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {content.footer.startProjectLabel}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-500 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 text-[11px] text-mist/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {copyrightBeforeYear}
            <CopyrightYear fallback={content.footer.defaultYear} />
            {copyrightAfterYear}
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-sm transition-colors duration-300 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            {content.footer.backToTopLabel}
            <ArrowUpRight size={14} className="-rotate-45" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
