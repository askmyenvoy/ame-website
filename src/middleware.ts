import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isSearchIndexingDisabled } from '@/lib/search-indexing';

export function middleware(request: NextRequest) {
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
