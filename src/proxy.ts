import { NextResponse, type NextRequest } from 'next/server';
import { getCaseStudy } from '@/lib/case-studies';

// Resolve unknown slugs before the streaming shell sends a successful status.
export function proxy(request: NextRequest) {
    const slug = request.nextUrl.pathname.split('/')[2];
    if (!getCaseStudy(slug)) {
        return NextResponse.rewrite(new URL('/404', request.url), { status: 404 });
    }
    return NextResponse.next();
}

export const config = { matcher: '/projects/:slug' };
