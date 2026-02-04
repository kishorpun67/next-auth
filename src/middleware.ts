import { NextResponse, NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // 1. Get the token from cookies
  const token = request.cookies.get('token')?.value

  // 2. Define which paths are "Public" (don't need login)
  const isPublicPath = request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/signup'

  // 3. Logic: If user is logged in, don't let them go to /login
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL('/profile', request.nextUrl))
  }

  // 4. Logic: If user is NOT logged in and tries to access a private page
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.nextUrl))
  }
}

// 5. The Matcher: Tells Next.js which routes to run middleware on
export const config = {
  matcher: [
    '/',
    '/profile',
    '/login',
    '/signup',
  ],
}