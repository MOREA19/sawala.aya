import type { MetadataRoute } from "next";

import { getSite } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const { url } = getSite("en");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${url}/sitemap.xml`,
    host: url,
  };
}
