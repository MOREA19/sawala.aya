import type { ElementType, ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  titleId?: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h2" | "h3";
  className?: string;
  titleClassName?: string;
  introClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  intro,
  align = "left",
  tone = "light",
  as,
  className,
  titleClassName,
  introClassName,
}: SectionHeadingProps) {
  const Heading = (as ?? "h2") as ElementType;
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "flex items-center gap-3 text-eyebrow uppercase",
            isDark ? "text-paper/60" : "text-teal",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-7 bg-linear-to-r",
              isDark ? "from-paper/45 to-paper/0" : "from-teal-soft to-teal/0",
            )}
          />
          {eyebrow}
        </p>
      ) : null}

      <Heading
        id={titleId}
        className={cn(
          "mt-5 max-w-4xl font-heading text-h2 font-medium text-balance",
          isDark ? "text-paper" : "text-ink",
          eyebrow ? "" : "mt-0",
          titleClassName,
        )}
      >
        {title}
      </Heading>

      {intro ? (
        <p
          className={cn(
            "mt-6 max-w-2xl text-body-lg",
            isDark ? "text-paper/70" : "text-ink/70",
            introClassName,
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
