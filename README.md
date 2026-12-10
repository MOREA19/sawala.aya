# SAWALA.AYA

Bilingual single-page website for SAWALA.AYA, an independent product design
and creative studio. The site is built with Next.js App Router, TypeScript,
Tailwind CSS v4, Motion, and Lenis.

- English: `/en`
- Bahasa Indonesia: `/id`
- `/` redirects to the visitor's preferred language (English by default).

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 and TypeScript in strict mode
- Tailwind CSS v4 with `@theme` design tokens
- Motion for scroll reveals and hover micro-interactions
- Lenis for smooth scrolling, disabled when reduced motion is requested
- `next/font/local` for the brand typefaces
- `next/image` for portfolio covers
- pnpm

## Getting started

Requirements: Node.js 20 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The proxy resolves the locale from the
`NEXT_LOCALE` cookie or the `Accept-Language` header, so `/` becomes `/en` or
`/id`.

### Scripts

| Script              | Purpose                                                   |
| ------------------- | --------------------------------------------------------- |
| `pnpm dev`          | Sync fonts, then start the development server             |
| `pnpm build`        | Sync fonts, then create a production build                |
| `pnpm start`        | Serve the production build                                |
| `pnpm lint`         | Run ESLint                                                |
| `pnpm typecheck`    | Run the TypeScript compiler without emitting files        |
| `pnpm fonts:sync`   | Regenerate `src/fonts/generated.ts` from local font files |
| `pnpm brand:assets` | Regenerate logo, icon, and favicon assets                 |
| `pnpm format`       | Format the project with Prettier                          |
| `pnpm format:check` | Verify formatting without writing changes                 |

## Languages

The site ships with English (`en`) and Bahasa Indonesia (`id`) dictionaries.

- `src/app/[locale]/layout.tsx` is the root layout and validates the locale.
- `generateStaticParams` prerenders `/en` and `/id`.
- `src/proxy.ts` redirects paths without a locale prefix. It checks the
  `NEXT_LOCALE` cookie first, then the `Accept-Language` header, falls back to
  English, and preserves the requested path and query string. The redirect is
  `307` with `Vary: Accept-Language, Cookie` because the destination depends on
  the request.
- `LocaleSwitcher` in the navbar links to the other locale, keeps the current
  hash so switching language from `#works` lands on the same section, and stores
  the explicit choice in the `NEXT_LOCALE` cookie. Returning to `/` later keeps
  that language instead of re-detecting it.
- Canonical, `hreflang`, Open Graph locale, JSON-LD, sitemap alternates, and the
  generated OG/Twitter images are all locale-aware.
- `/` is intentionally not a page. Requests are redirected by Proxy, which keeps
  the two locale trees static and avoids duplicate content.

To change wording, edit the `siteEn` and `siteId` objects in
`src/content/site.ts`. Both implement the same `SiteContent` type, so TypeScript
reports any missing translation. Portfolio category labels are localized through
`content.works.categories` while `src/content/works.ts` keeps stable English
category keys for data.

## Project structure

```text
src/
  app/                  App Router entry, metadata, SEO routes, global styles
    [locale]/           Locale root layout, page, and generated OG images
    global-not-found.tsx
  components/
    icons/              Custom 24x24 SVG icon set and typed registry
    layout/             Smooth scrolling and layout helpers
    providers/          Motion configuration
    sections/           Page sections, from Hero through Footer
    ui/                 Button, Container, SectionHeading, Reveal, Badge, Logo,
                        LocaleSwitcher
  content/
    site.ts             English and Indonesian dictionaries, navigation, SEO
    works.ts            Typed portfolio entries and category filters
  fonts/                Local font files and the generated font module
  lib/                  Class merging, clipboard, motion, Lenis, structured data
  proxy.ts              Locale redirect for paths without a language prefix
public/
  brand/                Logo lockups and mark assets
  works/                Portfolio cover images
scripts/
  generate-brand-assets.mjs
  sync-fonts.mjs
```

## Fonts

The design calls for Agrandir for headings and Open Sauce for body copy.

1. Add the licensed font files to:
   - `src/fonts/agrandir/`
   - `src/fonts/open-sauce/`
2. Supported extensions: `.woff2`, `.woff`, `.ttf`, `.otf`.
3. Run `pnpm fonts:sync` (or `pnpm dev` / `pnpm build`, which run it
   automatically).

`scripts/sync-fonts.mjs` detects weights and styles from filenames. For example
`Agrandir-Medium.woff2` is treated as weight 500, while files containing
`variable`, `[wght]`, or `vf` are exposed as the full `100 900` range. Files
without a recognizable weight fall back to 400.

The generated module defines `--font-heading-loaded` and `--font-body-loaded`.
`globals.css` maps them to `--font-heading` and `--font-body`, with system
fallbacks when the font files are missing. The build never fails because a font
file is absent.

## Logo and brand assets

The current logo lockups live in `public/brand/`:

- `logo.png` for light backgrounds
- `logo-inverse.png` for dark backgrounds
- `logo-mark.png` for standalone use
- matching SVG sources

The reusable `<Logo />` component in `src/components/ui/Logo.tsx` reads from a
single `LOGO_SOURCES` map. If the final SVG lockup can adapt its wordmark to dark
backgrounds, point both variants at the SVG in that map. No section needs to
change.

App icons and the favicon are generated from the brand mark:

- `src/app/icon.svg`
- `src/app/apple-icon.png`
- `src/app/favicon.ico`

To rebuild them after changing the mark geometry, run `pnpm brand:assets`.

## Adding portfolio work

The portfolio intentionally ships empty. Placeholder tiles are labeled
"Selected works coming soon" instead of showing fictional projects.

1. Add cover images to `public/works/` (for example
   `public/works/object-study-01.jpg`). Use a landscape image at roughly
   4:3 for the best crop.
2. Add an entry to `works` in `src/content/works.ts`:

```ts
export const works: readonly Work[] = [
  {
    id: "object-study-01",
    title: "Object Study 01",
    category: "Product Design",
    year: "2026",
    cover: "/works/object-study-01.jpg",
    description: "A short description of the project and its outcome.",
    slug: "object-study-01",
    // Optional: link the card to a case study.
    href: "/works/object-study-01",
  },
];
```

Valid categories are `Product Design`, `Product Development`,
`Material Exploration`, and `Creative & Visual Design`. The filter tabs update
automatically. When the array is no longer empty, the placeholder tiles are
replaced by real cards.

## Editing content and contact details

All copy lives in `src/content/site.ts`: `siteEn` contains the English strings
and `siteId` the Indonesian ones. This includes navigation, section text, CTAs,
contact template, social links, and SEO fields. Work entries live in
`src/content/works.ts`.

Before launch, replace these placeholders in both dictionaries:

- `content.email` and the `mailto:` link in `content.socials` — currently
  `hello@sawalaaya.com`.
- `content.socials` Instagram and Facebook URLs — currently generic profile
  links.
- `content.url` / `NEXT_PUBLIC_SITE_URL` — defaults to
  `https://sawalaaya.com`.
- `content.contact.messageTemplate`, if the studio wants different intake
  questions.

The contact section copies the template through the Clipboard API with a
textarea fallback. It announces success or failure through `aria-live`.

## SEO and metadata

- Metadata API configuration is in `src/app/[locale]/layout.tsx`, with
  per-locale titles, descriptions, canonical URLs, and `hreflang` alternates.
- Open Graph and Twitter images are generated with `next/og` from
  `src/app/[locale]/opengraph-image.tsx` and
  `src/app/[locale]/twitter-image.tsx`, using the active locale's tagline.
- `Organization` JSON-LD is generated in `src/lib/structured-data.ts`.
- `sitemap.xml` lists both locales with alternate language links,
  `robots.txt` points at the sitemap, and `manifest.webmanifest` is generated in
  `src/app/`.
- Icons and the favicon use the App Router file conventions.
- Unmatched routes use `src/app/global-not-found.tsx` with links to both
  languages.

Set the production origin before deploying:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deployment

The locale pages are prerendered and deploy to Vercel without extra
configuration:

1. Push the repository to a Git provider.
2. Import it in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL`.
4. Build with `pnpm build`.

Any host that runs Next.js (Node.js server) works as well. A pure static export
is not supported because the locale redirect uses Proxy.

## Accessibility and motion

- One `h1`, semantic section landmarks, and a skip link.
- Visible `:focus-visible` rings and labeled icon-only links.
- The mobile menu is a modal dialog with focus trapping, Escape handling, and
  body scroll locking.
- Lenis and animation transforms are disabled under
  `prefers-reduced-motion: reduce`.
- Color pairings use the brand palette with AA body text contrast in mind.

## Design tokens

Brand tokens are defined in `src/app/globals.css`:

| Token         | Value     |
| ------------- | --------- |
| `--ink`       | `#00130F` |
| `--forest`    | `#012A27` |
| `--teal`      | `#043D3A` |
| `--teal-soft` | `#0B5A55` |
| `--mist`      | `#F4F7F6` |
| `--paper`     | `#FFFFFF` |
| `--line`      | `#D9E2E0` |

The shared easing curve is
`cubic-bezier(0.22, 1, 0.36, 1)`, available as the `ease-brand` utility.
