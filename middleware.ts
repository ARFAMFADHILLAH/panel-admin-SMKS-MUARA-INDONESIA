import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSession } from '@/lib/auth'

const ADMIN_PATHS = ['/admin/dashboard']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  const isAdminPath = ADMIN_PATHS.some(path => pathname.startsWith(path))
  if (!isAdminPath) {
    return NextResponse.next()
  }
  
  const session = await getSession(request)
  if (!session) {
    const loginUrl = new URL('/admin/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/dashboard/:path*']
}