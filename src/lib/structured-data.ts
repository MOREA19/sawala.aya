import { getSite, type Locale } from "@/content/site";

export function getOrganizationSchema(locale: Locale) {
  const content = getSite(locale);
  const socialProfiles = content.socials
    .filter((social) => !social.placeholder && social.href.startsWith("http"))
    .map((social) => social.href);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${content.url}/#organization`,
    name: content.name,
    alternateName: content.wordmark,
    url: content.url,
    logo: `${content.url}/brand/logo.png`,
    image: `${content.url}/brand/logo.png`,
    description: content.description,
    slogan: content.tagline,
    email: content.email,
    knowsLanguage: ["English", "Indonesian"],
    ...(socialProfiles.length > 0 ? { sameAs: socialProfiles } : {}),
  };
}
