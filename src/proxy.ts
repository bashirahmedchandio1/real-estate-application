import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { verifyAdminToken } from '@/lib/admin-token'

const isAdminRoute = createRouteMatcher(['/admin(.*)'])
const isPublicAdminRoute = createRouteMatcher(['/admin/login'])

export default clerkMiddleware(async (auth, req) => {
  // Protect admin routes
  if (isAdminRoute(req) && !isPublicAdminRoute(req)) {
    const adminToken = req.cookies.get('wonre_admin_session')?.value
    
    if (!adminToken) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }

    const adminSession = await verifyAdminToken(adminToken)
    if (!adminSession) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
  }
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}