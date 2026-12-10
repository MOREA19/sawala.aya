"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { easeBrand, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  amount?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  once = true,
  amount = 0.2,
}: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once,
        amount,
        margin: revealViewport.margin,
      }}
      transition={{ duration: 0.8, ease: easeBrand, delay }}
    >
      {children}
    </motion.div>
  );
}
