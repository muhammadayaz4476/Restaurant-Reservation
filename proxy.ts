import { NextRequest, NextResponse } from 'next/server'

const protectedRoutes = ['/user', '/admin']
const publicAuthRoutes = ['/auth/login', '/auth/register', '/auth/forgot-password', '/auth/reset-password', '/admin/login']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasToken = Boolean(request.cookies.get('authToken')?.value)
  const isAdminLogin = pathname === '/admin/login'

  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !hasToken && !isAdminLogin) {
    const url = request.nextUrl.clone()
    url.pathname = isAdminLogin ? '/admin/login' : '/auth/login'
    url.searchParams.set('from', pathname)
    return NextResponse.redirect(url)
  }

  if (publicAuthRoutes.includes(pathname) && hasToken) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.startsWith('/admin') ? '/admin/dashboard' : '/user/dashboard'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/user/:path*', '/admin/:path*', '/auth/login', '/auth/register', '/auth/forgot-password', '/auth/reset-password'],
}
