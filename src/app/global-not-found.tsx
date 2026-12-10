import type { Metadata } from "next";
import Link from "next/link";

import { bodyFont, headingFont } from "@/fonts/generated";

import "./globals.css";

const fontClassNames = [headingFont?.variable, bodyFont?.variable]
  .filter(Boolean)
  .join(" ");

export const metadata: Metadata = {
  title: "Page not found | SAWALA.AYA",
  description:
    "The page you are looking for does not exist or has moved. Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`h-full ${fontClassNames}`.trim()}>
      <body className="flex min-h-full flex-col bg-mist text-ink">
        <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(11,90,85,0.1),transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-[100%_0_100%_0] bg-[linear-gradient(135deg,rgba(11,90,85,0.08),transparent_68%)]"
          />

          <div className="relative w-full max-w-xl text-center">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper/70 px-4 py-2 text-[10px] font-semibold tracking-[0.22em] text-teal uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-teal-soft"
              />
              404
            </p>

            <h1 className="mt-6 font-heading text-[clamp(2.1rem,6vw,3.4rem)] leading-[1.05] font-medium tracking-[-0.03em] text-ink">
              Page not found
              <span className="text-teal-soft">.</span>
            </h1>

            <p className="mt-5 text-body-lg text-ink/65">
              The page you are looking for does not exist or has moved.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">
              Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/en"
                hrefLang="en"
                lang="en"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[linear-gradient(110deg,var(--color-teal-soft)_0%,var(--color-teal)_45%,var(--color-forest)_100%)] px-6 text-sm font-medium text-paper shadow-[0_18px_40px_-24px_rgba(0,19,15,0.8)] transition-transform duration-500 ease-brand hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:hover:translate-y-0"
              >
                Back to English site
              </Link>
              <Link
                href="/id"
                hrefLang="id"
                lang="id"
                className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-paper px-6 text-sm font-medium text-ink transition-colors duration-300 hover:border-ink/25 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                Kembali ke situs Indonesia
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
