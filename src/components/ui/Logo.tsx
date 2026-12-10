import Image from "next/image";

import { cn } from "@/lib/cn";

/**
 * The official logo is currently supplied as PNG lockups. When the final SVG
 * lockup is available, swap the two sources below in one place. If that SVG
 * adapts its wordmark to dark backgrounds with currentColor, both variants can
 * point at the same file.
 */
const LOGO_SOURCES = {
  light: "/brand/logo.png",
  dark: "/brand/logo-inverse.png",
} as const;

type LogoProps = {
  variant?: keyof typeof LOGO_SOURCES;
  className?: string;
  preload?: boolean;
};

export function Logo({ variant = "light", className, preload }: LogoProps) {
  return (
    <Image
      src={LOGO_SOURCES[variant]}
      alt="SAWALA.AYA"
      width={260}
      height={64}
      preload={preload}
      draggable={false}
      className={cn("h-8 w-auto sm:h-9", className)}
    />
  );
}
