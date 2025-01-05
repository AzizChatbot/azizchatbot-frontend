import { NextResponse, type NextRequest } from "next/server";
import { Session } from "better-auth/types";
// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  try {
    const reqHeaders = new Headers();
    reqHeaders.set("Cookie", request.headers.get("cookie") || "");
    console.log(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/get-session`);
    const sessionReq = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/get-session`,
      { headers: reqHeaders }
    );
    const session: Session = await sessionReq.json();
    if (!session) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
    return NextResponse.next();
  } catch (error) {
    return NextResponse.redirect(new URL("/", request.url));
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|auth|$|logout).*)",
  ],
};
