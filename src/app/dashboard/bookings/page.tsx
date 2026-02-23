import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function BookingsPage() {
    const session = await auth();
    const userId = session?.user?.id;

    const bookings = await prisma.booking.findMany({
        where: {
            OR: [
                { clientId: userId },
                { expertId: userId },
            ],
        },
        include: {
            expert: {
                select: { fullName: true, expertProfile: { select: { photoUrl: true, baseRate: true } } },
            },
            client: { select: { fullName: true } },
        },
        orderBy: { scheduledAt: 'desc' },
    });

    const statusColors: Record<string, string> = {
        CONFIRMED: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        PENDING: 'bg-amber-50 text-amber-600 border-amber-100',
        CANCELLED: 'bg-red-50 text-red-600 border-red-100',
        COMPLETED: 'bg-blue-50 text-blue-600 border-blue-100',
    };

    const paymentColors: Record<string, string> = {
        PAID: 'text-emerald-600',
        UNPAID: 'text-amber-600',
        REFUNDED: 'text-red-500',
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
                    <p className="text-slate-500 text-sm mt-1">{bookings.length} booking{bookings.length !== 1 ? 's' : ''} total</p>
                </div>
                <Link
                    href="/experts"
                    className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-medium hover:from-emerald-400 hover:to-teal-400 transition-all shadow-lg shadow-emerald-500/20"
                >
                    + Book New Expert
                </Link>
            </div>

            {bookings.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    </div>
                    <h3 className="text-lg font-bold text-slate-700 mb-2">No bookings yet</h3>
                    <p className="text-slate-400 text-sm mb-6">Browse our expert directory and book your first consultation.</p>
                    <Link
                        href="/experts"
                        className="inline-flex px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-emerald-600 transition"
                    >
                        Find an Expert →
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {bookings.map((b) => {
                        const isPast = new Date(b.scheduledAt) < new Date();
                        return (
                            <div
                                key={b.id}
                                className={`bg-white rounded-2xl border border-slate-100 p-6 hover:border-emerald-200 transition-all ${isPast ? 'opacity-70' : ''}`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                            {b.expert.fullName[0]}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900">{b.expert.fullName}</p>
                                            <p className="text-slate-400 text-sm mt-0.5">
                                                {new Date(b.scheduledAt).toLocaleDateString('en-US', {
                                                    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
                                                })} at {new Date(b.scheduledAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                            <p className="text-slate-400 text-xs mt-0.5">{b.durationMinutes} min session</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[b.status]}`}>
                                            {b.status}
                                        </span>
                                        <span className={`text-xs font-medium ${paymentColors[b.paymentStatus]}`}>
                                            {b.paymentStatus === 'PAID' ? '✓ Paid' : b.paymentStatus}
                                        </span>
                                        <span className="text-sm font-bold text-slate-900">${b.totalAmount.toFixed(2)}</span>
                                        {b.meetingLink && !isPast && (
                                            <a
                                                href={b.meetingLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-1.5 bg-emerald-500 text-white rounded-lg text-xs font-medium hover:bg-emerald-400 transition"
                                            >
                                                Join Meeting
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
