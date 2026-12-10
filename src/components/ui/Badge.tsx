import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type BadgeProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function Badge({ children, tone = "light", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase",
        tone === "light"
          ? "border-line bg-paper/70 text-ink/70"
          : "border-paper/15 bg-paper/5 text-paper/70",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(135deg,var(--color-teal-soft),var(--color-ink))]"
      />
      {children}
    </span>
  );
}
