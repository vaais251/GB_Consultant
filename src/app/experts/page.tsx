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
    return prisma.user.findMany({
        where: {
            role: 'EXPERT',
            expertProfile: { isActive: true },
        },
        include: { expertProfile: true },
        orderBy: { createdAt: 'desc' },
    });
}

export default async function ExpertsPage() {
    const experts = await getActiveExperts();

    return (
        <>
            {/* Hero */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900" />
                <Image
                    src="/hunza-valley.png"
                    alt="Hunza Valley"
                    fill
                    className="object-cover opacity-20 mix-blend-luminosity"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">About Us</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 leading-tight">
                        Meet Our <span className="text-emerald-400">Local Experts</span>
                    </h1>
                    <p className="text-slate-300 mt-6 text-lg max-w-2xl mx-auto leading-relaxed">
                        Every expert on GB Guide is a certified, vetted professional with deep roots in Gilgit-Baltistan.
                        They don&apos;t just know the trails — they grew up walking them.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Our Mission</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">
                                Connecting Travelers with Authentic Local Knowledge
                            </h2>
                            <p className="text-slate-500 mt-6 leading-relaxed">
                                GB Guide was born from a simple belief: the best travel experiences come from local expertise.
                                We connect you with certified guides who have spent their lives exploring and protecting the
                                landscapes of Gilgit-Baltistan.
                            </p>
                            <p className="text-slate-500 mt-4 leading-relaxed">
                                Every expert undergoes a rigorous verification process including DTS licensing checks,
                                skill assessments, and community endorsements. Your safety and satisfaction are our
                                non-negotiable standards.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-8">
                                {[
                                    { value: '100%', label: 'DTS Licensed' },
                                    { value: '15+', label: 'Avg. Years Experience' },
                                    { value: '4.9★', label: 'Client Rating' },
                                    { value: '24/7', label: 'Support Available' },
                                ].map((s) => (
                                    <div key={s.label} className="bg-white p-4 rounded-2xl border border-slate-100">
                                        <p className="text-2xl font-bold text-emerald-600">{s.value}</p>
                                        <p className="text-slate-500 text-sm mt-1">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="/fairy-meadows.png" alt="Fairy Meadows trek" fill className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Expert Directory */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Expert Directory</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
                            {experts.length} Active Expert{experts.length !== 1 ? 's' : ''}
                        </h2>
                    </div>

                    {experts.length === 0 ? (
                        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100">
                            <p className="text-slate-500">No experts found. Run the seed script to populate data.</p>
                            <code className="mt-4 inline-block text-xs bg-slate-900 text-emerald-400 px-4 py-2 rounded-lg font-mono">
                                npx tsx prisma/seed.ts
                            </code>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {experts.map((expert) => (
                                <div
                                    key={expert.id}
                                    className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:border-emerald-100 transition-all duration-300 group"
                                >
                                    {/* Photo header */}
                                    <div className="relative h-56 overflow-hidden">
                                        <Image
                                            src={expert.expertProfile?.photoUrl || '/passu-cones.png'}
                                            alt={expert.fullName}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                                        <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-emerald-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                                            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                            <span className="text-white text-xs font-medium">Available</span>
                                        </div>
                                        <div className="absolute bottom-4 left-5 right-5">
                                            <h3 className="text-white text-xl font-bold">{expert.fullName}</h3>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-emerald-300 text-sm font-semibold">${expert.expertProfile?.baseRate}/hr</span>
                                                <span className="text-slate-400 text-xs">•</span>
                                                <span className="text-slate-300 text-xs">{expert.country}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Body */}
                                    <div className="p-6">
                                        <p className="text-slate-500 text-sm leading-relaxed mb-5">
                                            {expert.expertProfile?.bio}
                                        </p>

                                        {/* Languages */}
                                        <div className="mb-5">
                                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Languages</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {expert.expertProfile?.languages?.map((lang: string) => (
                                                    <span
                                                        key={lang}
                                                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-100"
                                                    >
                                                        {lang}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <Link
                                            href="/auth"
                                            className="block w-full text-center py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40"
                                        >
                                            Book Consultation
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-slate-950">
                <div className="max-w-3xl mx-auto text-center px-4">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Want to Become an Expert?</h2>
                    <p className="text-slate-400 mb-8">
                        If you&apos;re a certified local guide with DTS licensing, join our platform and connect with travelers worldwide.
                    </p>
                    <Link
                        href="/auth"
                        className="inline-flex px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl font-semibold text-sm shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all hover:-translate-y-1"
                    >
                        Apply as an Expert
                    </Link>
                </div>
            </section>
        </>
    );
}
