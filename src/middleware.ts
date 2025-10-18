import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { auth } from '@/auth';

const protededRoutes = ['/profile', '/wishlist', '/checkout'];

export default async function middleware(request: NextRequest) {
  const session = await auth();

  const { pathname } = request.nextUrl;

  const isProtected = protededRoutes.find((route) =>
    pathname.startsWith(route)
  );

  console.log('Middleware session: ', isProtected, protededRoutes, pathname);

  if (isProtected && !session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname === '/login' && session) {
    const callbackUrl = request.nextUrl.searchParams.get('callbackUrl');

    if (callbackUrl && callbackUrl.startsWith('/')) {
      return NextResponse.redirect(new URL(callbackUrl, request.url));
    }
    
    return NextResponse.redirect(new URL('/profile', request.url));
  }

  return NextResponse.next();

}

export const config = {
  matcher: ['/profile', '/wishlist', '/checkout', '/login'],
};