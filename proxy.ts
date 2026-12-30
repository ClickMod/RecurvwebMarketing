import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  DEMO_ACCESS_COOKIE,
  demoAccessCookieOptions,
  demoAccessCookieValue,
  isDemoAccessToken,
} from "@/lib/demo-access";
import { hostnameFromHostHeader, isPlatformHost, isPlatformStagingHost } from "@/lib/platform/hosts";

const STATIC_FILE = /\.[a-zA-Z0-9]+$/;

function requestHost(request: NextRequest): string | null {
  return request.headers.get("x-forwarded-host") ?? request.headers.get("host");
}

function shouldRewritePlatformPath(pathname: string): boolean {
  if (pathname.startsWith("/_next")) return false;
  if (pathname.startsWith("/api")) return false;
  if (pathname === "/sitemap.xml" || pathname === "/robots.txt") return false;
  if (pathname === "/llms.txt") return true;
  if (STATIC_FILE.test(pathname)) return false;
  return true;
}

/**
 * Next.js 16 runs this file instead of middleware.ts.
 * Platform hosts are rewritten onto the internal /platform-site tree.
 * A valid Pipedrive redirect (?access=) sets a signed cookie and drops the query.
 */
export async function proxy(request: NextRequest) {
  const host = requestHost(request);
  const { pathname } = request.nextUrl;
  const platform = isPlatformHost(host);
  const hostname = hostnameFromHostHeader(host);

  if (hostname === "www.platform.recurv.tech") {
    const url = request.nextUrl.clone();
    url.hostname = "platform.recurv.tech";
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  if (!platform && (pathname === "/platform-site" || pathname.startsWith("/platform-site/"))) {
    return new NextResponse(null, { status: 404 });
  }

  if (pathname.length > 1 && pathname.endsWith("/") && !pathname.startsWith("/_next")) {
    const destination = `${pathname.replace(/\/+$/, "") || "/"}${request.nextUrl.search}`;
    return NextResponse.redirect(new URL(destination, request.url), platform ? 301 : 308);
  }

  if (platform && pathname === "/llms.txt") {
    const url = request.nextUrl.clone();
    url.pathname = "/platform-llms.txt";
    const response = NextResponse.rewrite(url);
    if (isPlatformStagingHost(host)) {
      response.headers.set("X-Robots-Tag", "noindex");
    }
    return response;
  }

  if (platform && shouldRewritePlatformPath(pathname) && !pathname.startsWith("/platform-site")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/platform-site" : `/platform-site${pathname}`;
    const response = NextResponse.rewrite(url);
    if (isPlatformStagingHost(host)) {
      response.headers.set("X-Robots-Tag", "noindex");
    }
    return response;
  }

  if (pathname !== "/demo") {
    return NextResponse.next();
  }

  const token = request.nextUrl.searchParams.get("access");
  const secret = process.env.DEMO_ACCESS_TOKEN;
  if (!secret || !isDemoAccessToken(token)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.searchParams.delete("access");
  const response = NextResponse.redirect(url);
  response.cookies.set(
    DEMO_ACCESS_COOKIE,
    await demoAccessCookieValue(secret),
    demoAccessCookieOptions(),
  );
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
