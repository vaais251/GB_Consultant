// middleware.ts — Route Protection
export { auth as middleware } from '@/auth';

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/bookings/:path*',
        '/profile/:path*',
    ],
};
