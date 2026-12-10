import type { ReactNode } from "react";

export interface IconProps {
  size?: number;
  className?: string;
  title?: string;
}

type SvgIconProps = IconProps & {
  children: ReactNode;
};

export function SvgIcon({ size = 24, className, title, children }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
