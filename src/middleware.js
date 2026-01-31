import { NextResponse } from 'next/server';

// Define protected routes
// const protectedRoutes = ['/cart', '/checkout',];

// Function to check if user is authenticated
function isAuthenticated(request) {
    const accessToken = request.cookies.get('accessToken');
    return !!accessToken;
}

// Middleware function
export function middleware(request) {
    // const isProtectedRoute = protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route));

    // if (isProtectedRoute) {
    //     if (!isAuthenticated(request)) {
    //         // If not authenticated, redirect to login page
    //         return NextResponse.redirect(new URL('/login', request.url));
    //     }
    // }

    // For non-protected routes, proceed normally
    return NextResponse.next();
}

// Configuring the middleware to run for certain paths
export const config = {
    matcher: ['/cart', '/checkout'],
};
