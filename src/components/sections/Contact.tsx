"use client";

import { useEffect, useRef, useState } from "react";

import { iconRegistry } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/content/site";
import { copyToClipboard } from "@/lib/clipboard";

const ArrowUpRight = iconRegistry.arrowUpRight;
const CopyIcon = iconRegistry.copy;
const CheckIcon = iconRegistry.check;

type CopyStatus = "idle" | "copied" | "error";

export function Contact({ content }: { content: SiteContent }) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const copied = await copyToClipboard(content.contact.messageTemplate);
    setStatus(copied ? "copied" : "error");

    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }

    resetTimer.current = window.setTimeout(() => setStatus("idle"), 2600);
  };

  const isCopied = status === "copied";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(150deg,var(--color-teal-soft)_0%,var(--color-teal)_26%,var(--color-ink)_72%)] opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(127,231,219,0.16),transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-[24rem] w-[24rem] rounded-[100%_0_100%_0] bg-[linear-gradient(135deg,rgba(11,90,85,0.4),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={content.contact.eyebrow}
              title={content.contact.heading}
              titleId="contact-title"
              intro={content.contact.body}
              tone="dark"
              titleClassName="max-w-[15ch]"
            />

            <Reveal delay={0.12} y={18}>
              <div className="mt-10">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-paper/60 uppercase">
                  {content.contact.preferEmailLabel}
                </p>
                {/* TODO: Update the address in src/content/content.ts once the studio inbox is ready. */}
                <a
                  href={`mailto:${content.email}`}
                  className="group mt-3 inline-flex items-center gap-3 font-heading text-[clamp(1.35rem,2.6vw,2rem)] tracking-[-0.02em] text-paper transition-colors duration-300 hover:text-[#7FE7DB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                >
                  <span className="link-underline">{content.email}</span>
                  <ArrowUpRight
                    size={22}
                    className="text-paper/60 transition-[color,transform] duration-500 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7FE7DB]"
                  />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18} y={18}>
              <div className="mt-12 border-t border-paper/12 pt-6">
                <p className="font-heading text-[15px] tracking-[-0.01em] text-paper/85">
                  {content.contact.signOff.studio}
                </p>
                <p className="mt-1.5 flex items-center gap-2.5 text-[13px] text-paper/65">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#7FE7DB]/70"
                  />
                  {content.contact.signOff.tagline}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.14} y={24}>
              <div className="relative overflow-hidden rounded-panel border border-paper/12 bg-paper/[0.055] p-6 backdrop-blur-md sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-10 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(127,231,219,0.14),transparent_68%)]"
                />

                <div className="relative flex flex-col gap-5 border-b border-paper/12 pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-paper/60 uppercase">
                      {content.contact.starterLabel}
                    </p>
                    <p className="mt-1.5 text-sm text-paper/65">
                      {content.contact.starterNote}
                    </p>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    className="shrink-0 border-paper/20 bg-paper text-ink hover:border-paper/40 hover:bg-mist"
                    aria-label={content.contact.copyLabel}
                  >
                    {isCopied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                    {isCopied
                      ? content.contact.copiedLabel
                      : status === "error"
                        ? content.contact.errorLabel
                        : content.contact.copyLabel}
                  </Button>
                </div>

                <p className="relative mt-6 text-[13.5px] leading-[1.75] whitespace-pre-line text-paper/70">
                  {content.contact.messageTemplate}
                </p>

                <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-paper/12 pt-4 text-[10px] tracking-[0.18em] text-paper/60 uppercase">
                  <span>{content.contact.templateLabel}</span>
                  <span>{content.contact.templateAction}</span>
                </div>

                <p role="status" aria-live="polite" className="sr-only">
                  {status === "copied"
                    ? content.contact.copySuccessStatus
                    : status === "error"
                      ? content.contact.copyErrorStatus
                      : ""}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
