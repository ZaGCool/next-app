import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isValidLocale, type Locale } from "@/i18n/config";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function proxy(req: NextRequest) {
  //   console.log("Proxy request URL:", req.url);
  //   console.log(req.nextUrl.pathname);
  const response = NextResponse.next();
  const localeCookie = req.cookies.get("locale")?.value;
  const locale = resolveLocale(req, localeCookie);
  response.cookies.set("locale", locale, {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });

  const cookie = req.cookies.get("token");
  //   console.log("Cookie value:", cookie);
  if (req.nextUrl.pathname === "/" && !cookie) {
    console.log("Cookie not found, redirecting to /login");
    const redirectRes = NextResponse.redirect(new URL("/auth/login", req.url));
    redirectRes.cookies.set("locale", locale, {
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
    });
    return redirectRes;
  }
  if (req.nextUrl.pathname.startsWith("/api/")) {
    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });
  }

  return response;
}

export const config = {
  matcher: ["/api/:path*", "/"],
};

function resolveLocale(req: NextRequest, localeCookie?: string): Locale {
  if (localeCookie && isValidLocale(localeCookie)) {
    return localeCookie;
  }

  const acceptLanguage =
    req.headers.get("accept-language")?.toLowerCase() ?? "";
  if (acceptLanguage.includes("en")) {
    return "en-US";
  }

  return defaultLocale;
}
