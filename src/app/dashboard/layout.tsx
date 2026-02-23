import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import DashboardSidebar from '@/components/DashboardSidebar';

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();
    if (!session?.user) {
        redirect('/auth');
    }

    return (
        <div className="flex min-h-screen bg-slate-50 pt-0">
            {/* Hide the global navbar in dashboard — add pt-0 and render own sidebar */}
            <DashboardSidebar />
            <main className="flex-1 overflow-auto">
                <div className="max-w-6xl mx-auto px-6 py-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
