import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const authToken = request.cookies.get('auth_token');
    const isAuthPage = request.nextUrl.pathname.startsWith('/login');
    const isPublicPage = request.nextUrl.pathname === '/';

    if (!authToken && !isAuthPage && !isPublicPage) {
        // If user is not authenticated and trying to access a protected route
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (authToken && isAuthPage) {
        // If user is already authenticated and trying to access login page
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
