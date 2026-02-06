import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This is a mock authentication check. In a real app, you'd verify a session cookie.
function isAuthenticated(request: NextRequest): boolean {
  // For this demo, we'll just assume the user is "logged in" if they aren't on the login page.
  // In a real app, you would inspect a token from cookies.
  // This logic is simplified to allow the mock login to work.
  // The UserProvider on the client side will manage the actual user object.
  return true; 
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define protected routes
  const isAppRoute = !pathname.startsWith('/login');

  if (isAppRoute) {
    // In a real app, the isAuthenticated function would be robust.
    // Since we can't truly check auth state here, we'll allow access and let the client-side UserProvider handle the state.
    // A real middleware would look like this:
    // if (!isAuthenticated(request)) {
    //   return NextResponse.redirect(new URL('/login', request.url));
    // }
  }

  // If trying to access login page while "authenticated", redirect to home
  if (pathname.startsWith('/login')) {
     // A real app might redirect authenticated users away from login.
     // For our demo, we allow access to login page always.
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
