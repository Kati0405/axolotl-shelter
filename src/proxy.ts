import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { isAdminEmail } from '@/lib/admin';

export async function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;

    console.log('[middleware] pathname =', pathname);

    const isAdminPath = pathname === '/admin' || pathname.startsWith('/admin/');
    if (!isAdminPath) {
        return NextResponse.next();
    }

    const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token) {
        console.log('[middleware] no token, redirect to /login');
        const loginUrl = req.nextUrl.clone();
        loginUrl.pathname = '/login';
        loginUrl.searchParams.set('callbackUrl', pathname);
        return NextResponse.redirect(loginUrl);
    }

    interface Token {
        email?: string;
    }

    const email = (token as Token).email;

    console.log('[middleware] token email =', email);
    console.log('[middleware] ADMIN_EMAILS =', process.env.ADMIN_EMAILS);

    const isAdmin = isAdminEmail(email);

    console.log('[middleware] isAdmin =', isAdmin);

    if (!isAdmin) {
        console.log('[middleware] not admin, redirect to /');
        const url = req.nextUrl.clone();
        url.pathname = '/';
        return NextResponse.redirect(url);
    }

    console.log('[middleware] admin OK, continue');
    return NextResponse.next();
}

export const config = {
    matcher: ['/admin', '/admin/:path*'],
};
