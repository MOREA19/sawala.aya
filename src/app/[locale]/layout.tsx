import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/sections/Navbar";
import { getSite, isLocale, localeMeta, locales, type Locale } from "@/content/site";
import { bodyFont, headingFont } from "@/fonts/generated";
import { getOrganizationSchema } from "@/lib/structured-data";

import "../globals.css";

const fontClassNames = [headingFont?.variable, bodyFont?.variable]
  .filter(Boolean)
  .join(" ");

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    return {};
  }

  const locale: Locale = localeParam;
  const content = getSite(locale);
  const alternateLocale = locale === "en" ? "id" : "en";

  return {
    metadataBase: new URL(content.url),
    title: {
      default: content.seo.title,
      template: `%s | ${content.name}`,
    },
    description: content.seo.description,
    applicationName: content.name,
    authors: [{ name: content.name, url: content.url }],
    creator: content.name,
    publisher: content.name,
    keywords: [...content.seo.keywords],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        id: "/id",
        "x-default": "/en",
      },
    },
    category: "design",
    openGraph: {
      type: "website",
      locale: content.seo.locale,
      alternateLocale: [localeMeta[alternateLocale].ogLocale],
      url: `${content.url}/${locale}`,
      siteName: content.name,
      title: content.seo.title,
      description: content.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: content.seo.title,
      description: content.seo.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#00130F",
  colorScheme: "light",
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const content = getSite(locale);
  const schema = JSON.stringify(getOrganizationSchema(locale)).replace(/</g, "\\u003c");

  return (
    <html
      lang={localeMeta[locale].htmlLang}
      className={`h-full ${fontClassNames}`.trim()}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
        <MotionProvider>
          <SmoothScroll />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper focus:outline-2 focus:outline-offset-4 focus:outline-ink"
          >
            {content.ui.skipToContent}
          </a>
          <Navbar content={content} locale={locale} />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
