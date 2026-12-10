import type { Transition } from "motion/react";

export const easeBrand = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = {
  duration: 0.75,
  ease: easeBrand,
};

export const revealViewport = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -8% 0px",
} as const;
