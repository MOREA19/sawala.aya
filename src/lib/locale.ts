import { localeCookie, type Locale } from "@/content/site";

/** Persists an explicit language choice for future visits to `/`. */
export function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
