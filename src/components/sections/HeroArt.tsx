"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function HeroArt() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });
  const parallax = useTransform(scrollYProgress, [0, 1], [22, -22]);

  return (
    <div
      ref={wrapperRef}
      className="relative isolate aspect-[4/5] w-full overflow-hidden rounded-panel border border-line bg-paper shadow-soft sm:aspect-[4/3] lg:aspect-[4/4.55]"
    >
      <motion.div className="hero-parallax absolute inset-0" style={{ y: parallax }}>
        <svg
          viewBox="0 0 520 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient
              id="hero-bg"
              x1="60"
              y1="10"
              x2="470"
              y2="610"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFFFFF" />
              <stop offset="0.55" stopColor="#F8FBFA" />
              <stop offset="1" stopColor="#EDF4F2" />
            </linearGradient>
            <linearGradient
              id="hero-leaf"
              x1="294"
              y1="94"
              x2="422"
              y2="298"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#0B5A55" />
              <stop offset="0.52" stopColor="#043D3A" />
              <stop offset="1" stopColor="#00130F" />
            </linearGradient>
            <linearGradient
              id="hero-leaf-soft"
              x1="74"
              y1="424"
              x2="198"
              y2="544"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#0B5A55" />
              <stop offset="1" stopColor="#012A27" />
            </linearGradient>
            <linearGradient
              id="hero-pill"
              x1="314"
              y1="414"
              x2="430"
              y2="488"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#0B5A55" />
              <stop offset="1" stopColor="#00130F" />
            </linearGradient>
            <linearGradient
              id="hero-line"
              x1="66"
              y1="342"
              x2="290"
              y2="462"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#043D3A" stopOpacity="0.45" />
              <stop offset="1" stopColor="#00130F" stopOpacity="0.12" />
            </linearGradient>
            <pattern
              id="hero-dots"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.5" fill="#012A27" fillOpacity="0.07" />
            </pattern>
            <clipPath id="hero-clip">
              <rect width="520" height="620" rx="0" />
            </clipPath>
          </defs>

          <rect width="520" height="620" fill="url(#hero-bg)" />
          <rect width="520" height="620" fill="url(#hero-dots)" />

          <g clipPath="url(#hero-clip)">
            <motion.g
              animate={{ y: [0, -14, 0], rotate: [0, 1.6, 0] }}
              transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: "360px", originY: "200px" }}
            >
              <path
                d="M302 88c88 20 148 102 118 198-61-7-113-45-138-103-16-37-8-70 20-95Z"
                fill="url(#hero-leaf)"
              />
              <path
                d="M309 100c54 27 88 77 99 144-51-14-86-51-99-144Z"
                stroke="#F4F7F6"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
            </motion.g>

            <motion.g
              animate={{ y: [0, 12, 0], rotate: [0, -1.2, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: "176px", originY: "392px" }}
            >
              <rect
                x="64"
                y="332"
                width="224"
                height="122"
                rx="61"
                transform="rotate(-27 64 332)"
                stroke="url(#hero-line)"
                strokeWidth="1.5"
              />
              <rect
                x="88"
                y="354"
                width="176"
                height="78"
                rx="39"
                transform="rotate(-27 88 354)"
                stroke="#043D3A"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
            </motion.g>

            <motion.g
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect
                x="312"
                y="414"
                width="132"
                height="66"
                rx="33"
                transform="rotate(24 312 414)"
                fill="url(#hero-pill)"
              />
              <circle cx="408" cy="520" r="86" stroke="#043D3A" strokeOpacity="0.14" />
              <circle cx="408" cy="520" r="6" fill="#043D3A" fillOpacity="0.28" />
            </motion.g>

            <motion.g
              animate={{ y: [0, 10, 0], rotate: [0, -1.4, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: "132px", originY: "486px" }}
            >
              <path
                d="M62 514c5-50 38-84 88-94 1 50-30 85-88 94Z"
                fill="url(#hero-leaf-soft)"
              />
              <path
                d="M74 512c24-30 47-52 72-70"
                stroke="#F4F7F6"
                strokeOpacity="0.24"
                strokeWidth="1.5"
              />
            </motion.g>

            <path
              d="M64 218c44-28 94-32 142-12"
              stroke="#043D3A"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <circle cx="206" cy="206" r="3.5" fill="#0B5A55" fillOpacity="0.35" />
          </g>
        </svg>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between text-[9px] font-semibold tracking-[0.22em] text-ink/55 uppercase"
      >
        <span>Ideas</span>
        <span className="mx-4 h-px flex-1 bg-line" />
        <span>Form</span>
      </div>
    </div>
  );
}
