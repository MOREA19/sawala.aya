import { site } from "@/content/site";

export function getOrganizationSchema() {
  const socialProfiles = site.socials
    .filter((social) => !social.placeholder && social.href.startsWith("http"))
    .map((social) => social.href);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.wordmark,
    url: site.url,
    logo: `${site.url}/brand/logo.png`,
    image: `${site.url}/brand/logo.png`,
    description: site.description,
    slogan: site.tagline,
    email: site.email,
    ...(socialProfiles.length > 0 ? { sameAs: socialProfiles } : {}),
  };
}
