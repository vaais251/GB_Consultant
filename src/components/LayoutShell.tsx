'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LayoutShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isDashboard = pathname.startsWith('/dashboard');
    const isAuth = pathname.startsWith('/auth');
    const hideChrome = isDashboard || isAuth;

    return (
        <>
            {!hideChrome && <Navbar />}
            <main className="flex flex-col min-h-screen w-full">
                {children}
            </main>
            {!hideChrome && <Footer />}
        </>
    );
}
