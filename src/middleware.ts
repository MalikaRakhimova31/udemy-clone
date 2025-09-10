import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale, type Locale } from "@/shared/config/i18n";

function getLocale(pathname: string): Locale | null {
  const pathLocale = pathname.split("/")[1];
  if (locales.includes(pathLocale as Locale)) return pathLocale as Locale;
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const localeInPath = getLocale(pathname);
  if (!localeInPath) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip next internal paths
    "/((?!_next|.*\\.[\\w-]+$).*)",
  ],
};
