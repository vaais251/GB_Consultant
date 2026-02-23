import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

// Force dynamic to always fetch fresh expert data
export const dynamic = 'force-dynamic';

async function getFeaturedExperts() {
  const experts = await prisma.user.findMany({
    where: {
      role: 'EXPERT',
      expertProfile: { isActive: true },
    },
    include: { expertProfile: true },
    take: 6,
    orderBy: { createdAt: 'desc' },
  });
  return experts;
}

export default async function HomePage() {
  const experts = await getFeaturedExperts();

  return (
    <>
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* BG layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900" />
        <Image
          src="/passu-cones.png"
          alt="Passu Cones, Gilgit-Baltistan"
          fill
          className="object-cover opacity-25 mix-blend-luminosity"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8 animate-fade-in-up">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-200 uppercase tracking-wider">
              Gilgit-Baltistan&apos;s #1 Expert Platform
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 animate-fade-in-up delay-100">
            Discover the
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Roof of the World
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light mb-10 animate-fade-in-up delay-200">
            Connect with certified local experts, plan unforgettable adventures, and explore the majestic Karakoram, Himalaya, and Hindu Kush ranges.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Link
              href="/auth"
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white rounded-2xl font-semibold transition-all shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-1 text-sm"
            >
              Book a Consultation — Free
            </Link>
            <Link
              href="/destinations"
              className="px-8 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white rounded-2xl font-medium transition-all border border-white/20 hover:border-white/30 text-sm"
            >
              Explore Destinations →
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-8 mt-14 animate-fade-in-up delay-400">
            {[
              { value: '500+', label: 'Local Experts' },
              { value: '4.9★', label: 'Avg. Rating' },
              { value: '50+', label: 'Destinations' },
              { value: '10K+', label: 'Happy Travelers' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* ═══════════════ HOW IT WORKS ═══════════════ */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
              Your Journey in Three Steps
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              From planning to experiencing — we make exploring Gilgit-Baltistan simple, safe, and unforgettable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Choose Your Expert',
                desc: 'Browse our directory of certified local guides. Filter by specialty, language, and region.',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                ),
              },
              {
                step: '02',
                title: 'Book a Consultation',
                desc: 'Schedule a video call to discuss your travel goals, preferences, and budget with your guide.',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                ),
              },
              {
                step: '03',
                title: 'Start Your Adventure',
                desc: 'Receive a custom itinerary, connect with DTS-licensed tour partners, and embark on your trip.',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.58-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-white rounded-3xl p-8 border border-slate-100 hover:border-emerald-200 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="absolute top-6 right-6 text-6xl font-black text-slate-100 group-hover:text-emerald-50 transition-colors">
                  {item.step}
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURED EXPERTS ═══════════════ */}
      <section id="featured" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Meet Your Guides</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">Featured Experts</h2>
              <p className="text-slate-500 mt-3 max-w-lg">
                Certified, local professionals who bring unmatched knowledge and passion to every journey.
              </p>
            </div>
            <Link
              href="/experts"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-medium transition-all hover:-translate-y-0.5 self-start md:self-auto"
            >
              View All Experts
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
          </div>

          {experts.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-700 mb-2">No experts yet</h3>
              <p className="text-slate-400 text-sm">Run the seed script to populate expert profiles.</p>
              <code className="mt-4 inline-block text-xs bg-slate-900 text-emerald-400 px-4 py-2 rounded-lg font-mono">
                npx tsx prisma/seed.ts
              </code>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {experts.map((expert) => (
                <div
                  key={expert.id}
                  className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-xl hover:border-emerald-100 transition-all duration-300 group"
                >
                  {/* Photo */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={expert.expertProfile?.photoUrl || '/passu-cones.png'}
                      alt={expert.fullName}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg">{expert.fullName}</h3>
                      <p className="text-emerald-300 text-sm font-medium">
                        ${expert.expertProfile?.baseRate}/hr
                      </p>
                    </div>
                    {expert.expertProfile?.isActive && (
                      <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-emerald-500/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span className="text-white text-xs font-medium">Active</span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 mb-4">
                      {expert.expertProfile?.bio}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {expert.expertProfile?.languages?.map((lang: string) => (
                        <span
                          key={lang}
                          className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-medium border border-slate-100"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/auth"
                      className="block w-full text-center py-2.5 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-sm font-medium transition-all"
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

      {/* ═══════════════ DESTINATIONS PREVIEW ═══════════════ */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Top Destinations</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">Where Will You Go?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Hunza Valley', img: '/hunza-valley.png', desc: 'Ancient forts, terraced orchards, and the Karakoram Highway.' },
              { name: 'Skardu', img: '/skardu.png', desc: 'Gateway to K2, Shangrila Lake, and Deosai Plains.' },
              { name: 'Fairy Meadows', img: '/fairy-meadows.png', desc: 'The meadow of dreams beneath Nanga Parbat.' },
            ].map((dest) => (
              <Link
                key={dest.name}
                href="/destinations"
                className="relative h-72 rounded-3xl overflow-hidden group cursor-pointer"
              >
                <Image src={dest.img} alt={dest.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-slate-300 text-sm">{dest.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-600 rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow-md"
            >
              View All Destinations
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA BANNER ═══════════════ */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-slate-900" />
        <Image src="/fairy-meadows.png" alt="Fairy Meadows" fill className="object-cover opacity-20 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/60 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">
            Ready to Experience the <span className="text-emerald-400">Magic of GB?</span>
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
            Join thousands of adventurers who trust GB Guide for safe, authentic, and unforgettable journeys through Pakistan&apos;s northern frontier.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth"
              className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-2xl hover:bg-emerald-50 transition-all shadow-2xl hover:-translate-y-1 text-sm"
            >
              Create Free Account
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-medium rounded-2xl border border-white/20 hover:bg-white/20 transition-all text-sm"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
