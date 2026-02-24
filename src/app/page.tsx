import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

// Force dynamic to always fetch fresh expert data
export const dynamic = 'force-dynamic';

async function getFeaturedExperts() {
  try {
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
  } catch {
    // Gracefully handle DB connection failures so the page still renders
    console.error('Failed to fetch experts — database may be offline.');
    return [];
  }
}

export default async function HomePage() {
  const experts = await getFeaturedExperts();

  return (
    <>
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
        {/* BG layers */}
        <div className="absolute inset-0 bg-slate-950 -z-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950/80 to-slate-950 -z-20" />
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000"
          alt="Passu Cones, Gilgit-Baltistan"
          fill
          className="object-cover opacity-30 mix-blend-screen animate-fade-in -z-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-950/40 to-slate-950/20 -z-10" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2.5 bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 shadow-2xl mb-8 animate-fade-in-up">
            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
            <span className="text-xs font-semibold text-emerald-50 uppercase tracking-wider">
              Gilgit-Baltistan&apos;s Premium Guide Platform
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6 animate-fade-in-up delay-100 drop-shadow-2xl">
            Discover the
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">
              Roof of the World
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light mb-10 animate-fade-in-up delay-200 drop-shadow">
            Connect with certified local experts, plan unforgettable adventures, and explore the majestic Karakoram, Himalaya, and Hindu Kush ranges.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in-up delay-300">
            <Link
              href="/auth"
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white rounded-full font-bold transition-all shadow-[0_8px_30px_rgb(16,185,129,0.3)] hover:shadow-[0_8px_40px_rgb(16,185,129,0.5)] hover:-translate-y-1 text-base tracking-wide flex items-center justify-center gap-2"
            >
              Book Consultation — Free
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
            <Link
              href="/destinations"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-lg text-white rounded-full font-semibold transition-all border border-white/10 hover:border-white/20 text-base tracking-wide flex items-center justify-center gap-2"
            >
              Explore Destinations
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
                className="relative bg-white rounded-3xl p-8 border border-slate-200/60 hover:border-emerald-500/30 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="absolute top-2 right-2 text-6xl font-black text-slate-50 group-hover:text-emerald-50/50 transition-colors duration-500 select-none">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-8 group-hover:bg-emerald-500 group-hover:text-white transition-colors shadow-sm">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {experts.map((expert) => (
                <div
                  key={expert.id}
                  className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 hover:border-emerald-100 transition-all duration-300 group flex flex-col"
                >
                  {/* Photo */}
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={expert.expertProfile?.photoUrl || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800'}
                      alt={expert.fullName}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 -z-10"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-80 pointer-events-none" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="text-white font-bold text-2xl drop-shadow-md">{expert.fullName}</h3>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-emerald-300 text-sm font-semibold tracking-wide">
                          ${expert.expertProfile?.baseRate}/hr
                        </span>
                      </div>
                    </div>
                    {expert.expertProfile?.isActive && (
                      <div className="absolute top-5 right-5 flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full shadow-lg">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,1)] animate-pulse" />
                        <span className="text-white text-xs font-semibold tracking-wide">Active</span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 mb-5 flex-1">
                      {expert.expertProfile?.bio}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {expert.expertProfile?.languages?.map((lang: string) => (
                        <span
                          key={lang}
                          className="px-3 py-1 bg-slate-50 text-slate-600 rounded-full text-xs font-semibold border border-slate-200/60"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/auth"
                      className="flex items-center justify-center gap-2 w-full py-3.5 bg-slate-900 hover:bg-emerald-600 text-white rounded-2xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/10 hover:shadow-emerald-600/20"
                    >
                      Book Consultation
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════ DESTINATIONS PREVIEW ═══════════════ */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-50/50 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Top Destinations</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">Where Will You Go?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Hunza Valley', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1000', desc: 'Ancient forts, terraced orchards, and the Karakoram Highway.' },
              { name: 'Skardu', img: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1000', desc: 'Gateway to K2, Shangrila Lake, and Deosai Plains.' },
              { name: 'Fairy Meadows', img: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=1000', desc: 'The meadow of dreams beneath Nanga Parbat.' },
            ].map((dest) => (
              <Link
                key={dest.name}
                href="/destinations"
                className="relative h-80 rounded-[2rem] overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-500 block"
              >
                <Image src={dest.img} alt={dest.name} fill className="object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 ease-out -z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <h3 className="text-white text-3xl font-bold mb-2 drop-shadow-lg">{dest.name}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{dest.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white border-2 border-slate-100 hover:border-emerald-200 text-slate-700 hover:text-emerald-700 rounded-full text-base font-bold transition-all shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1"
            >
              Explore All Regions
              <svg className="w-5 h-5 flex-shrink-0 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA BANNER ═══════════════ */}
      <section className="relative py-32 overflow-hidden">
        {/* Advanced gradients & noise */}
        <div className="absolute inset-0 bg-slate-950 -z-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/60 via-slate-950 to-slate-950 -z-20" />
        <Image src="https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=2000" alt="Fairy Meadows" fill className="object-cover opacity-20 mix-blend-screen -z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent -z-10" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <div className="inline-block mb-6">
            <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8 tracking-tight drop-shadow-2xl">
            Experience the <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">Magic of GB</span>
          </h2>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Join thousands of adventurers who trust GB Guide for safe, authentic, and unforgettable journeys through Pakistan&apos;s northern frontier.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              href="/auth"
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 font-bold rounded-full hover:bg-emerald-50 transition-all shadow-[0_8px_30px_rgb(255,255,255,0.2)] hover:shadow-[0_8px_40px_rgb(255,255,255,0.3)] hover:-translate-y-1 text-base flex justify-center items-center gap-2"
            >
              Create Free Account
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto px-10 py-5 bg-white/5 backdrop-blur-xl text-white font-semibold rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-base flex justify-center items-center gap-2"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
