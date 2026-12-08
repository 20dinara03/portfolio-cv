import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Block legacy CV / resume PDF paths from ever being served. */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();

  if (
    lower.startsWith("/resume") ||
    lower.endsWith(".pdf") ||
    lower.includes("garipova_cv") ||
    lower.includes("dinara_garipova_cv")
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/resume/:path*", "/:path*.pdf", "/cv", "/cv/:path*"],
};
