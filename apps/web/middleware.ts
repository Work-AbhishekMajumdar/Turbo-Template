import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Array of routes that require authentication
const protectedRoutes = ['/dashboard', '/settings', '/profile'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the current route is protected
  const isProtectedRoute = protectedRoutes.some((route) => 
    pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    // In this app, we store session state in cookies (fidusia_google_user or fidusia_access_token)
    const hasSession = 
      request.cookies.has('fidusia_google_user') || 
      request.cookies.has('fidusia_access_token');
    
    if (!hasSession) {
      // Redirect unauthenticated users to the homepage
      const loginUrl = new URL('/', request.url);
      loginUrl.searchParams.set('auth_required', 'true');
      loginUrl.searchParams.set('redirect_to', pathname);
      
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Apply middleware everywhere EXCEPT Next.js internals, API routes, and static assets
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|assets|images).*)'],
};
