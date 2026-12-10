import { NextResponse, type NextRequest } from "next/server";

import {
  defaultLocale,
  isLocale,
  localeCookie,
  locales,
  type Locale,
} from "@/content/site";

function detectLocale(header: string | null): Locale {
  if (!header) return defaultLocale;

  const tags = header
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase() ?? "");

  for (const tag of tags) {
    if (tag === "id" || tag.startsWith("id-")) return "id";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocale) {
    return NextResponse.next();
  }

  const preferred = request.cookies.get(localeCookie)?.value;
  const target: Locale =
    preferred && isLocale(preferred)
      ? preferred
      : detectLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${target}` : `/${target}${pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\.[^/]+$).*)"],
};
