"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

import { easeBrand } from "@/lib/motion";

type MotionProviderProps = {
  children: ReactNode;
};

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: easeBrand }}>
      {children}
    </MotionConfig>
  );
}
