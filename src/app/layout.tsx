import type { Metadata, Viewport } from "next";

import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/sections/Navbar";
import { site } from "@/content/site";
import { bodyFont, headingFont } from "@/fonts/generated";
import { getOrganizationSchema } from "@/lib/structured-data";

import "./globals.css";

const fontClassNames = [headingFont?.variable, bodyFont?.variable]
  .filter(Boolean)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: `%s | ${site.name}`,
  },
  description: site.seo.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [...site.seo.keywords],
  alternates: {
    canonical: "/",
  },
  category: "design",
  openGraph: {
    type: "website",
    locale: site.seo.locale,
    url: site.url,
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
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

export const viewport: Viewport = {
  themeColor: "#00130F",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const schema = JSON.stringify(getOrganizationSchema()).replace(/</g, "\\u003c");

  return (
    <html lang="en" className={`h-full ${fontClassNames}`.trim()}>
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
            Skip to content
          </a>
          <Navbar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
