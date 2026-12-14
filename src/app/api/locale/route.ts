import { NextResponse } from "next/server";
import { defaultLocale, isValidLocale } from "@/i18n/config";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const localeParam = url.searchParams.get("locale") ?? defaultLocale;
  const locale = isValidLocale(localeParam) ? localeParam : defaultLocale;

  const redirectParam = url.searchParams.get("redirect") ?? "/";
  const redirectPath = redirectParam.startsWith("/") ? redirectParam : "/";

  const response = NextResponse.redirect(new URL(redirectPath, request.url));
  response.cookies.set("locale", locale, {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}
