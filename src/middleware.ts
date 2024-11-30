import { NextResponse, type NextRequest } from 'next/server'
const publicRoutes = ['/', '/auth/login', '/auth/register', '/logout']

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const isUnprotectedRoute = publicRoutes.includes(request.nextUrl.pathname)
  const accessToken = request.cookies.get('auth.access_token')
  const refreshToken = request.cookies.get('auth.refresh_token')


  if (!isUnprotectedRoute && !accessToken && !refreshToken) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  return NextResponse.next()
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
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}