import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isSearchIndexingDisabled } from '@/lib/search-indexing';

const frenchRedirects: Record<string, string> = {
  '/fr/coordination-reunions': '/articles/meeting-coordination',
  '/fr/cout-coordination-reunions': '/articles/cost-of-meeting-coordination',
};

export function middleware(request: NextRequest) {
  const frenchTarget = frenchRedirects[request.nextUrl.pathname];
  if (frenchTarget) {
    return NextResponse.redirect(new URL(frenchTarget, request.url), 301);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', request.nextUrl.pathname);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  if (isSearchIndexingDisabled()) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico|\\.well-known|.*\\..*).*)',
};
