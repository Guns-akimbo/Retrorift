import { NextResponse, type NextRequest } from "next/server";

// admin.<domain> serves the back office: "/" there maps to /admin. On the shop domain, /admin
// is sent to the subdomain once ADMIN_HOST is set (e.g. ADMIN_HOST=admin.retrorift.com).
export function middleware(request: NextRequest) {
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
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|images/|brand/|favicon.ico|.*\\.(?:png|jpg|jpeg|webp|svg|ico|txt)$).*)"],
};
