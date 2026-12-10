import type { MouseEventHandler, ReactNode } from "react";

import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  target?: string;
  rel?: string;
  download?: boolean | string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
  "aria-live"?: "polite" | "assertive" | "off";
};

const baseStyles =
  "inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium leading-none transition-[background-position,transform,box-shadow,border-color,background-color,color] duration-500 ease-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(110deg,var(--color-teal-soft)_0%,var(--color-teal)_45%,var(--color-forest)_100%)] bg-[length:200%_100%] bg-[position:0%_50%] text-paper shadow-[0_18px_40px_-24px_rgba(0,19,15,0.8)] hover:bg-[position:100%_50%] motion-safe:hover:-translate-y-0.5",
  secondary:
    "border border-line bg-paper text-ink hover:border-ink/25 hover:bg-white hover:shadow-soft motion-safe:hover:-translate-y-0.5",
  outline:
    "border border-paper/25 bg-paper/5 text-paper hover:border-paper/45 hover:bg-paper/10 motion-safe:hover:-translate-y-0.5",
  ghost: "text-ink hover:text-teal",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-[52px] px-7 text-[15px]",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  target,
  rel,
  download,
  type = "button",
  disabled,
  "aria-label": ariaLabel,
  "aria-live": ariaLive,
}: ButtonProps) {
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        target={target}
        rel={target === "_blank" ? (rel ?? "noopener noreferrer") : rel}
        download={download}
        aria-label={ariaLabel}
        aria-live={ariaLive}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-live={ariaLive}
    >
      {children}
    </button>
  );
}
