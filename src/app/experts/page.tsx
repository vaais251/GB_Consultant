import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Experts — GB Guide',
    description: 'Meet our certified local experts in Gilgit-Baltistan. Browse guides by specialty, language, and region.',
};

export const dynamic = 'force-dynamic';

async function getActiveExperts() {
    try {
        return await prisma.user.findMany({
            where: {
                role: 'EXPERT',
                expertProfile: { isActive: true },
            },
            include: { expertProfile: true },
            orderBy: { createdAt: 'desc' },
        });
    } catch {
        console.error('Failed to fetch experts — database may be offline.');
        return [];
    }
}

export default async function ExpertsPage() {
    const experts = await getActiveExperts();

    return (
        <>
            {/* Hero */}
            <section className="relative pt-32 lg:pt-40 pb-24 overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950/80 to-slate-950 -z-20" />
                <Image
                    src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2000"
                    alt="Mountains of Gilgit-Baltistan"
                    fill
                    className="object-cover opacity-30 mix-blend-screen animate-fade-in -z-10"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-950/40 to-slate-950/20 -z-10" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
                    <div className="inline-flex items-center gap-2.5 bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 shadow-2xl mb-8 animate-fade-in-up">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
                        <span className="text-xs font-semibold text-emerald-50 uppercase tracking-wider">
                            About Us
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mt-4 leading-[1.1] drop-shadow-2xl animate-fade-in-up delay-100">
                        Meet Our <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">Local Experts</span>
                    </h1>
                    <p className="text-slate-300 mt-8 text-xl max-w-3xl mx-auto leading-relaxed font-light drop-shadow animate-fade-in-up delay-200">
                        Every expert on GB Guide is a certified, vetted professional with deep roots in Gilgit-Baltistan.
                        They don&apos;t just know the trails — they grew up walking them.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-emerald-100/30 rounded-full blur-[120px] -z-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Our Mission</span>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 leading-tight tracking-tight">
                                Connecting Travelers with Authentic Local Knowledge
                            </h2>
                            <p className="text-slate-600 mt-6 leading-relaxed text-lg">
                                GB Guide was born from a simple belief: the best travel experiences come from local expertise.
                                We connect you with certified guides who have spent their lives exploring and protecting the
                                landscapes of Gilgit-Baltistan.
                            </p>
                            <p className="text-slate-600 mt-4 leading-relaxed text-lg">
                                Every expert undergoes a rigorous verification process including DTS licensing checks,
                                skill assessments, and community endorsements. Your safety and satisfaction are our
                                non-negotiable standards.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-10">
                                {[
                                    { value: '100%', label: 'DTS Licensed' },
                                    { value: '15+', label: 'Avg. Years Experience' },
                                    { value: '4.9★', label: 'Client Rating' },
                                    { value: '24/7', label: 'Support Available' },
                                ].map((s) => (
                                    <div key={s.label} className="bg-white p-6 rounded-[1.5rem] border border-slate-200/60 shadow-sm hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300">
                                        <p className="text-3xl font-black text-emerald-600">{s.value}</p>
                                        <p className="text-slate-500 text-sm mt-2 font-medium">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 relative h-[400px] lg:h-[600px] w-full rounded-[2rem] overflow-hidden shadow-xl group">
                            <Image src="https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=1600" alt="Fairy Meadows trek" fill className="object-cover hover:scale-105 transition-transform duration-700 ease-out -z-10" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Expert Directory */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Expert Directory</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">
                            {experts.length} Active Expert{experts.length !== 1 ? 's' : ''}
                        </h2>
                    </div>

                    {experts.length === 0 ? (
                        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100">
                            <p className="text-slate-500 mb-4 text-lg">No experts found. Run the seed script to populate data.</p>
                            <code className="inline-block text-sm bg-slate-900 text-emerald-400 px-6 py-3 rounded-xl font-mono shadow-lg">
                                npx tsx prisma/seed.ts
                            </code>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {experts.map((expert) => (
                                <div
                                    key={expert.id}
                                    className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
                                >
                                    {/* Photo header */}
                                    <div className="relative h-72 w-full overflow-hidden">
                                        <Image
                                            src={expert.expertProfile?.photoUrl || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800'}
                                            alt={expert.fullName}
                                            fill
                                            className="object-cover hover:scale-110 transition-transform duration-700 ease-in-out -z-10"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 pointer-events-none" />
                                        <div className="absolute top-5 right-5 flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full shadow-lg">
                                            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,1)] animate-pulse" />
                                            <span className="text-white text-xs font-semibold tracking-wide">Available</span>
                                        </div>
                                        <div className="absolute bottom-5 left-6 right-6">
                                            <h3 className="text-white text-2xl font-bold drop-shadow-md">{expert.fullName}</h3>
                                            <div className="flex items-center gap-3 mt-1.5">
                                                <span className="text-emerald-300 text-sm font-bold tracking-wide">${expert.expertProfile?.baseRate}/hr</span>
                                                <span className="text-slate-400 text-xs">•</span>
                                                <span className="text-slate-200 text-sm font-medium">{expert.country}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Body */}
                                    <div className="p-8 flex flex-col flex-1">
                                        <p className="text-slate-600 text-[15px] leading-relaxed mb-6 flex-1 line-clamp-3">
                                            {expert.expertProfile?.bio}
                                        </p>

                                        {/* Languages */}
                                        <div className="mb-8">
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Languages</p>
                                            <div className="flex flex-wrap gap-2">
                                                {expert.expertProfile?.languages?.map((lang: string) => (
                                                    <span
                                                        key={lang}
                                                        className="px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold border border-emerald-100 shadow-sm"
                                                    >
                                                        {lang}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <Link
                                            href="/auth"
                                            className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white rounded-2xl text-sm font-bold transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
                                        >
                                            Book Consultation
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="relative py-28 overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/60 via-slate-950 to-slate-950 -z-20" />
                <Image src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2000" alt="Karakoram mountains" fill className="object-cover opacity-10 mix-blend-screen -z-10" />

                <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-2xl">
                        Want to <span className="text-emerald-400">Become an Expert?</span>
                    </h2>
                    <p className="text-slate-300 mb-10 text-lg md:text-xl font-light leading-relaxed">
                        If you&apos;re a certified local guide with DTS licensing, join our platform and connect with travelers worldwide.
                    </p>
                    <Link
                        href="/auth"
                        className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full font-bold text-base shadow-[0_8px_30px_rgb(16,185,129,0.3)] hover:shadow-[0_8px_40px_rgb(16,185,129,0.5)] transition-all hover:-translate-y-1"
                    >
                        Apply as an Expert
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </Link>
                </div>
            </section>
        </>
    );
}
