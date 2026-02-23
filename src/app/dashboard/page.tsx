import Link from 'next/link';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    const session = await auth();
    const userId = session?.user?.id;

    // Fetch upcoming bookings
    const upcomingBookings = await prisma.booking.findMany({
        where: {
            clientId: userId,
            scheduledAt: { gte: new Date() },
            status: { in: ['PENDING', 'CONFIRMED'] },
        },
        include: {
            expert: { select: { fullName: true, expertProfile: { select: { photoUrl: true } } } },
        },
        orderBy: { scheduledAt: 'asc' },
        take: 3,
    });

    // Fetch available experts for quick booking
    const experts = await prisma.user.findMany({
        where: { role: 'EXPERT', expertProfile: { isActive: true } },
        include: { expertProfile: true },
        take: 4,
    });

    const totalBookings = await prisma.booking.count({ where: { clientId: userId } });

    return (
        <div>
            {/* Welcome */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">
                    Welcome back, <span className="text-emerald-600">{session?.user?.name?.split(' ')[0]}</span>
                </h1>
                <p className="text-slate-500 mt-1 text-sm">Manage your consultations and explore new adventures.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {[
                    { label: 'Total Bookings', value: totalBookings, icon: '📅' },
                    { label: 'Upcoming', value: upcomingBookings.length, icon: '⏰' },
                    { label: 'Experts Available', value: experts.length, icon: '🏔️' },
                ].map((s) => (
                    <div key={s.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{s.label}</p>
                                <p className="text-3xl font-bold text-slate-900 mt-1">{s.value}</p>
                            </div>
                            <span className="text-2xl">{s.icon}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Upcoming Bookings */}
            <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900">Upcoming Consultations</h2>
                    <Link href="/dashboard/bookings" className="text-emerald-600 text-sm font-medium hover:text-emerald-500">
                        View All →
                    </Link>
                </div>

                {upcomingBookings.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
                        <p className="text-slate-400 text-sm">No upcoming consultations.</p>
                        <Link
                            href="/experts"
                            className="inline-flex mt-4 px-5 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-medium hover:bg-emerald-400 transition"
                        >
                            Book Your First Expert
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {upcomingBookings.map((b) => (
                            <div
                                key={b.id}
                                className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center justify-between hover:border-emerald-200 transition"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold text-sm">
                                        {b.expert.fullName[0]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900 text-sm">{b.expert.fullName}</p>
                                        <p className="text-slate-400 text-xs">
                                            {new Date(b.scheduledAt).toLocaleDateString('en-US', {
                                                weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${b.status === 'CONFIRMED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                        }`}>
                                        {b.status}
                                    </span>
                                    {b.meetingLink && (
                                        <a
                                            href={b.meetingLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-emerald-600 transition"
                                        >
                                            Join
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Quick Book */}
            <div>
                <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Book an Expert</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {experts.map((e) => (
                        <Link
                            key={e.id}
                            href={`/dashboard/book/${e.id}`}
                            className="bg-white rounded-2xl border border-slate-100 p-5 hover:border-emerald-200 hover:shadow-lg transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold">
                                    {e.fullName[0]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-slate-900 text-sm group-hover:text-emerald-600 transition">{e.fullName}</p>
                                    <p className="text-slate-400 text-xs truncate">{e.expertProfile?.languages?.join(', ')}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-emerald-600 font-bold text-sm">${e.expertProfile?.baseRate}/hr</p>
                                    <p className="text-slate-400 text-xs">Book →</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
