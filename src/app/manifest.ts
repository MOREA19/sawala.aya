import type { MetadataRoute } from "next";

import { getSite } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  const content = getSite("en");

  return {
    name: content.seo.title,
    short_name: content.name,
    description: content.seo.description,
    start_url: "/en",
    display: "standalone",
    background_color: "#F4F7F6",
    theme_color: "#00130F",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
