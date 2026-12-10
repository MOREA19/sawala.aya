import type { MetadataRoute } from "next";

import { getSite, locales } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getSite("en");
  const languages = Object.fromEntries(
    locales.map((locale) => [locale, `${url}/${locale}`]),
  );

  return locales.map((locale) => ({
    url: `${url}/${locale}`,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        ...languages,
        "x-default": `${url}/en`,
      },
    },
  }));
}
