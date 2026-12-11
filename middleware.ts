import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { type NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { sessionOptions, SessionData } from './lib/auth/session';

const intlMiddleware = createMiddleware(routing);

export async function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // Protect all /api/admin/* routes (except login/logout)
    if (pathname.startsWith('/api/admin')) {
        if (pathname === '/api/admin/login' || pathname === '/api/admin/logout') {
            return NextResponse.next();
        }

        const cookieStore = await cookies();
        const session = await getIronSession<SessionData>(cookieStore, sessionOptions);

        if (!session.isLoggedIn) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        return NextResponse.next();
    }

    // Protect /admin UI routes
    if (pathname.startsWith('/admin')) {
        if (pathname === '/admin/login') {
            return NextResponse.next();
        }

        const cookieStore = await cookies();
        const session = await getIronSession<SessionData>(cookieStore, sessionOptions);

        if (!session.isLoggedIn) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        return NextResponse.next();
    }

    // Non-admin API routes proceed directly (no unused Supabase session lookup overhead)
    if (pathname.startsWith('/api/')) {
        return NextResponse.next();
    }

    // Apply i18n middleware for public pages and attach detected locale header
    const response = intlMiddleware(request);
    const detectedLocale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'vi';
    response.headers.set('x-middleware-request-x-locale', detectedLocale);
    response.headers.set('x-locale', detectedLocale);
    return response;
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|manifest.json|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|jfif|json|txt|xml|ico)$).*)',
    ],
};
