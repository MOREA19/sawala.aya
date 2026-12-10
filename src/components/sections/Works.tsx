"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { iconRegistry } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/content/site";
import {
  workCategories,
  works,
  type Work,
  type WorkCategory,
  type WorkFilter,
} from "@/content/works";
import { easeBrand } from "@/lib/motion";
import { cn } from "@/lib/cn";

const ArrowUpRight = iconRegistry.arrowUpRight;

type PlaceholderTile = {
  category: WorkCategory;
  variant: number;
  className: string;
};

const placeholderTiles: readonly PlaceholderTile[] = [
  {
    category: "Product Design",
    variant: 0,
    className: "bg-[linear-gradient(145deg,#E7F0EE_0%,#FFFFFF_58%,#DDE9E6_100%)]",
  },
  {
    category: "Product Development",
    variant: 1,
    className: "bg-[linear-gradient(160deg,#F1F6F5_0%,#E2EDEA_55%,#FFFFFF_100%)]",
  },
  {
    category: "Material Exploration",
    variant: 2,
    className: "bg-[linear-gradient(135deg,#FFFFFF_0%,#E8F1EF_48%,#D7E5E2_100%)]",
  },
  {
    category: "Creative & Visual Design",
    variant: 3,
    className: "bg-[linear-gradient(150deg,#E4EEEC_0%,#F7FAF9_45%,#FFFFFF_100%)]",
  },
];

function EmptyArt({ variant }: { variant: number }) {
  const id = `empty-art-${variant}`;

  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <linearGradient
          id={id}
          x1="90"
          y1="40"
          x2="390"
          y2="290"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0B5A55" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#043D3A" stopOpacity="0.75" />
          <stop offset="1" stopColor="#00130F" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient
          id={`${id}-soft`}
          x1="120"
          y1="180"
          x2="330"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0B5A55" stopOpacity="0.16" />
          <stop offset="1" stopColor="#012A27" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {variant === 0 ? (
        <g>
          <path
            d="M356 44c58 20 82 72 60 128-56-12-85-56-78-118 6-4 12-7 18-10Z"
            fill={`url(#${id})`}
          />
          <path
            d="M104 274c6-70 52-118 124-128-4 72-52 120-124 128Z"
            fill={`url(#${id}-soft)`}
            stroke="#043D3A"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />
          <rect
            x="52"
            y="62"
            width="152"
            height="152"
            rx="76"
            transform="rotate(-24 52 62)"
            stroke="#043D3A"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <circle cx="286" cy="250" r="4" fill="#0B5A55" fillOpacity="0.6" />
        </g>
      ) : null}

      {variant === 1 ? (
        <g>
          <circle
            cx="332"
            cy="110"
            r="92"
            stroke="#043D3A"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <circle
            cx="332"
            cy="110"
            r="61"
            stroke="#043D3A"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <circle cx="332" cy="110" r="34" fill={`url(#${id})`} />
          <rect
            x="60"
            y="206"
            width="196"
            height="64"
            rx="32"
            fill={`url(#${id}-soft)`}
          />
          <rect
            x="60"
            y="206"
            width="196"
            height="64"
            rx="32"
            stroke="#043D3A"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <path d="M88 96h72" stroke="#043D3A" strokeOpacity="0.3" strokeWidth="1.2" />
          <circle cx="176" cy="96" r="3.5" fill="#0B5A55" fillOpacity="0.55" />
        </g>
      ) : null}

      {variant === 2 ? (
        <g>
          <rect x="64" y="54" width="208" height="64" rx="32" fill={`url(#${id})`} />
          <rect
            x="112"
            y="140"
            width="260"
            height="64"
            rx="32"
            stroke="#043D3A"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <rect
            x="64"
            y="226"
            width="152"
            height="52"
            rx="26"
            fill={`url(#${id}-soft)`}
          />
          <circle
            cx="394"
            cy="246"
            r="18"
            stroke="#043D3A"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <circle cx="394" cy="246" r="3" fill="#0B5A55" fillOpacity="0.5" />
        </g>
      ) : null}

      {variant === 3 ? (
        <g>
          <path
            d="M58 268C58 152 152 58 268 58"
            stroke="#043D3A"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path d="M58 268C58 188 124 122 204 122" fill={`url(#${id}-soft)`} />
          <path
            d="M392 72c34 16 50 46 44 82-36-6-56-32-52-76 3-2 5-4 8-6Z"
            fill={`url(#${id})`}
          />
          <rect
            x="256"
            y="212"
            width="164"
            height="60"
            rx="30"
            transform="rotate(-18 256 212)"
            stroke="#043D3A"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <circle cx="358" cy="186" r="4" fill="#0B5A55" fillOpacity="0.5" />
        </g>
      ) : null}
    </svg>
  );
}

function WorkCard({
  work,
  index,
  categoryLabel,
  viewProjectLabel,
}: {
  work: Work;
  index: number;
  categoryLabel: string;
  viewProjectLabel: string;
}) {
  const inner = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-mist">
        <Image
          src={work.cover}
          alt={`${work.title} — ${categoryLabel}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-brand motion-safe:group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(0,19,15,0.22)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 backdrop-blur transition-[opacity,transform] duration-500 ease-brand group-hover:opacity-100 motion-safe:translate-y-1 motion-safe:group-hover:translate-y-0">
          <ArrowUpRight size={17} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.18em] text-ink/60 uppercase">
          <span>{categoryLabel}</span>
          <span>{work.year}</span>
        </div>
        <h3 className="mt-3 font-heading text-h3 text-ink transition-colors duration-300 group-hover:text-teal">
          {work.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">{work.description}</p>
      </div>
    </>
  );

  const className =
    "group flex h-full flex-col overflow-hidden rounded-card border border-line bg-paper transition-[transform,box-shadow,border-color] duration-500 ease-brand hover:border-teal/20 hover:shadow-lift motion-safe:hover:-translate-y-1";

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.5, ease: easeBrand, delay: index * 0.04 }}
      className="h-full"
    >
      {work.href ? (
        <a
          href={work.href}
          className={className}
          aria-label={`${viewProjectLabel}: ${work.title}`}
        >
          {inner}
        </a>
      ) : (
        <article className={className}>{inner}</article>
      )}
    </motion.li>
  );
}

export function Works({ content }: { content: SiteContent }) {
  const [active, setActive] = useState<WorkFilter>("All");

  const filteredWorks = useMemo(
    () => works.filter((work) => active === "All" || work.category === active),
    [active],
  );

  const visiblePlaceholders = useMemo(
    () =>
      placeholderTiles.filter((tile) => active === "All" || tile.category === active),
    [active],
  );

  const isEmpty = works.length === 0;

  const activeCategoryLabel =
    active === "All"
      ? content.works.allCategoriesLabel
      : content.works.categories[active];

  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(11,90,85,0.07),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow={content.works.eyebrow}
              title={content.works.heading}
              titleId="works-title"
              intro={content.works.intro}
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] text-ink/60 uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-line" />
              {isEmpty
                ? content.works.statusEmpty
                : `${filteredWorks.length} ${content.works.selectedSuffix}`}
            </span>
          </div>
        </div>

        <div className="mt-10 border-y border-line py-4 lg:mt-12">
          <div
            role="group"
            aria-label={content.works.filterLabel}
            className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {workCategories.map((category) => {
              const isActive = active === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(category)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-[12px] font-medium transition-[background-color,border-color,color] duration-300 ease-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal",
                    isActive
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-transparent text-ink/60 hover:border-ink/30 hover:text-ink",
                  )}
                >
                  {category === "All"
                    ? content.works.allProjects
                    : content.works.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {isEmpty
            ? `${content.works.emptyLabel}. ${content.works.showingLabel} ${activeCategoryLabel}.`
            : `${filteredWorks.length} ${content.works.selectedSuffix} ${content.works.forLabel} ${activeCategoryLabel}.`}
        </p>

        {isEmpty ? (
          <ul
            className={cn(
              "mt-8 grid gap-4",
              active === "All" ? "sm:grid-cols-2" : "grid-cols-1",
            )}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visiblePlaceholders.map((tile, index) => (
                <motion.li
                  key={tile.category}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.5, ease: easeBrand, delay: index * 0.05 }}
                >
                  <article
                    className={cn(
                      "group relative isolate overflow-hidden rounded-card border border-line",
                      active === "All"
                        ? "aspect-[16/10]"
                        : "aspect-[16/10] lg:aspect-[21/9]",
                      tile.className,
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 transition-transform duration-700 ease-brand motion-safe:group-hover:scale-[1.03]"
                    >
                      <EmptyArt variant={tile.variant} />
                    </div>

                    <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-paper/75 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-ink/60 uppercase backdrop-blur">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-teal-soft"
                          />
                          {content.works.categories[tile.category]}
                        </span>
                        <span className="font-heading text-[11px] tracking-[0.16em] text-ink/60">
                          0{index + 1}
                        </span>
                      </div>

                      <div className="flex items-end justify-between gap-3">
                        <p className="max-w-[14ch] font-heading text-[clamp(1.25rem,2.2vw,1.7rem)] leading-[1.1] tracking-[-0.02em] text-ink/80">
                          {content.works.emptyLabel}
                        </p>
                      </div>
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : filteredWorks.length > 0 ? (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredWorks.map((work, index) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  index={index}
                  categoryLabel={content.works.categories[work.category]}
                  viewProjectLabel={content.works.viewProjectLabel}
                />
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="mt-8 flex min-h-[16rem] flex-col items-center justify-center rounded-card border border-line bg-paper/60 px-6 text-center">
            <p className="font-heading text-h3 text-ink">{content.works.emptyTitle}</p>
            <p className="mt-2 max-w-sm text-sm text-ink/60">
              {content.works.emptyBody}
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
