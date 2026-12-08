import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_COOKIE } from "@/lib/location";

// admin.<domain> serves the back office: "/" there maps to /admin. On the shop domain, /admin
// is sent to the subdomain once ADMIN_HOST is set (e.g. ADMIN_HOST=admin.retrorift.com).
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const { pathname, search } = request.nextUrl;
  const adminHost = process.env.ADMIN_HOST;

  const onAdminHost = adminHost ? host === adminHost : host.startsWith("admin.");
  if (onAdminHost) {
    if (!pathname.startsWith("/admin")) {
      const url = request.nextUrl.clone();
      url.pathname = `/admin${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  if (adminHost && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL(`${pathname}${search}`, `https://${adminHost}`));
  }

  // Pass the visitor's country (detected by the host) to the browser for first-visit defaults:
  // prices in pounds for UK visitors, the right country at checkout. Only a country code is kept.
  const response = NextResponse.next();
  const country = (
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    ""
  ).toUpperCase();
  if (/^[A-Z]{2}$/.test(country) && request.cookies.get(COUNTRY_COOKIE)?.value !== country) {
    response.cookies.set(COUNTRY_COOKIE, country, {
      path: "/",
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/|images/|brand/|favicon.ico|.*\\.(?:png|jpg|jpeg|webp|svg|ico|txt)$).*)"],
};
