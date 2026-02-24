import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Destinations & Partner Tours — GB Guide',
    description: 'Explore Hunza, Skardu, Fairy Meadows, Deosai, and more. Discover DTS-licensed partner tours in Gilgit-Baltistan.',
};

const regions = [
    {
        name: 'Hunza Valley',
        tagline: 'The Crown Jewel of Karakoram',
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1000',
        highlights: ['Baltit Fort', 'Eagle\'s Nest', 'Attabad Lake', 'Karimabad Bazaar', 'Borith Lake'],
        description:
            'Hunza Valley is a paradise nestled between the Karakoram Range — famous for its ancient forts, blooming apricot orchards, and the legendary Karakoram Highway. A must-visit for culture, photography, and trekking.',
    },
    {
        name: 'Skardu',
        tagline: 'Gateway to K2 & the Giants',
        image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1000',
        highlights: ['Shangrila Resort', 'Upper Kachura Lake', 'Shigar Fort', 'Satpara Lake', 'Manthal Buddha Rock'],
        description:
            'Skardu is the launchpad for the world\'s most iconic treks — K2 Base Camp, Concordia, and the Baltoro Glacier. Surrounded by turquoise lakes and towering 8000ers, it\'s pure adventure.',
    },
    {
        name: 'Fairy Meadows',
        tagline: 'The Meadow Beneath the Killer Mountain',
        image: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=1000',
        highlights: ['Nanga Parbat Base Camp', 'Alpine Meadows', 'Beyal Camp', 'Rupal Valley', 'Star Gazing'],
        description:
            'Perched at 3,300m, Fairy Meadows is a lush alpine plateau offering jaw-dropping views of Nanga Parbat — the world\'s 9th highest peak. A haven for trekkers and nature lovers.',
    },
    {
        name: 'Deosai National Park',
        tagline: 'The Land of Giants',
        image: 'https://images.unsplash.com/photo-1418065460487-3ce7c0c16362?q=80&w=1000',
        highlights: ['Sheosar Lake', 'Himalayan Brown Bear', 'Bara Pani', 'Wildflower Plains', 'Night Sky'],
        description:
            'At 4,114m, Deosai is one of the highest plateaus on Earth — a vast, treeless expanse covered in wildflowers during summer and home to the endangered Himalayan brown bear.',
    },
];

const partnerTours = [
    {
        name: 'Karakoram Explorer — 10 Days',
        operator: 'Northern Peaks Tours (DTS Licensed)',
        price: '$1,200',
        region: 'Hunza + Skardu',
        highlights: ['Karimabad Heritage Walk', 'Attabad Lake Boating', 'K2 Viewpoint Trek', 'Shigar Fort Stay'],
    },
    {
        name: 'Nanga Parbat Trek — 7 Days',
        operator: 'Summit GB Adventures (DTS Licensed)',
        price: '$890',
        region: 'Fairy Meadows',
        highlights: ['Fairy Meadows Camp', 'Beyal Camp Trek', 'Nanga Parbat Base Camp', 'Cultural Evening'],
    },
    {
        name: 'Deosai Wildlife Safari — 5 Days',
        operator: 'Wild North Expeditions (DTS Licensed)',
        price: '$650',
        region: 'Deosai + Skardu',
        highlights: ['Brown Bear Tracking', 'Sheosar Lake Camp', 'Satpara Lake Visit', 'Skardu Heritage Tour'],
    },
    {
        name: 'Heritage & Culture Circuit — 8 Days',
        operator: 'Silk Road Journeys (DTS Licensed)',
        price: '$980',
        region: 'Hunza + Gilgit',
        highlights: ['Baltit & Altit Forts', 'Rock Carvings at Chilas', 'Local Cuisine Tour', 'Passu Glacier Hike'],
    },
];

export default function DestinationsPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative pt-32 lg:pt-40 pb-20 overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950/80 to-slate-950 -z-20" />
                <Image src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2000" alt="Skardu" fill className="object-cover opacity-30 mix-blend-screen animate-fade-in -z-10" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-950/40 to-slate-950/20 -z-10" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
                    <div className="inline-flex items-center gap-2.5 bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 shadow-2xl mb-8 animate-fade-in-up">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
                        <span className="text-xs font-semibold text-emerald-50 uppercase tracking-wider">
                            Explore GB
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mt-4 leading-[1.1] drop-shadow-2xl animate-fade-in-up delay-100">
                        Destinations & <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">Partner Tours</span>
                    </h1>
                    <p className="text-slate-300 mt-8 text-xl max-w-3xl mx-auto leading-relaxed font-light drop-shadow animate-fade-in-up delay-200">
                        Immerse yourself in the breathtaking regions of Gilgit-Baltistan — from ancient Silk Road towns to the base of the world&apos;s mightiest peaks.
                    </p>
                </div>
            </section>

            {/* Regions Grid */}
            <section className="py-32 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-40 left-0 w-1/3 h-1/3 bg-teal-100/30 rounded-full blur-[150px] -z-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-24">
                        <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Iconic Regions</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">Explore Gilgit-Baltistan</h2>
                    </div>

                    <div className="space-y-24">
                        {regions.map((region, i) => (
                            <div
                                key={region.name}
                                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center`}
                            >
                                {/* Image — alternate sides */}
                                <div className={`relative h-[480px] lg:h-[600px] rounded-[2rem] overflow-hidden shadow-xl ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <Image src={region.image} alt={region.name} fill className="object-cover hover:scale-105 transition-transform duration-700 ease-out -z-10" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent pointer-events-none" />
                                    <div className="absolute top-6 left-6">
                                        <span className="inline-block bg-white/20 backdrop-blur-md text-white text-sm font-semibold px-4 py-2 rounded-full border border-white/20 shadow-lg">
                                            {region.tagline}
                                        </span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                                    <h3 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight">{region.name}</h3>
                                    <p className="text-slate-600 text-lg leading-relaxed mb-8">{region.description}</p>
                                    <div className="flex flex-wrap gap-3 mb-10">
                                        {region.highlights.map((h) => (
                                            <span
                                                key={h}
                                                className="px-4 py-2 bg-white border border-slate-200/60 text-slate-700 rounded-full text-sm font-semibold shadow-sm hover:border-emerald-300 transition-colors"
                                            >
                                                📍 {h}
                                            </span>
                                        ))}
                                    </div>
                                    <Link
                                        href="/auth"
                                        className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-emerald-600 text-white rounded-full text-base font-bold transition-all shadow-[0_8px_30px_rgb(15,23,42,0.2)] hover:shadow-[0_8px_40px_rgb(16,185,129,0.3)] hover:-translate-y-1"
                                    >
                                        Plan Your Trip
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partner Tours */}
            <section className="py-32 bg-white relative overflow-hidden">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-emerald-50/50 rounded-[100%] blur-[120px] -z-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">DTS Licensed</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">Partner Tour Packages</h2>
                        <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
                            Curated multi-day tours operated by DTS-licensed partners. All prices include accommodation, transport, and expert guidance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {partnerTours.map((tour) => (
                            <div
                                key={tour.name}
                                className="bg-white rounded-[2rem] p-8 flex flex-col h-full border border-slate-200 hover:border-emerald-500/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                                <div className="flex-1">
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-8 gap-4">
                                        <div>
                                            <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors tracking-tight">
                                                {tour.name}
                                            </h3>
                                            <p className="text-slate-500 text-sm mt-2 font-medium">{tour.operator}</p>
                                        </div>
                                        <div className="text-left sm:text-right">
                                            <p className="text-3xl font-black text-emerald-600">{tour.price}</p>
                                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-1">per person</p>
                                        </div>
                                    </div>

                                    <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm font-bold px-4 py-2 rounded-full border border-emerald-100 mb-8 shadow-sm">
                                        📍 {tour.region}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                        {tour.highlights.map((h) => (
                                            <div key={h} className="flex items-center gap-3 text-slate-600 font-medium">
                                                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                                </div>
                                                {h}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <Link
                                        href="/auth"
                                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-slate-900 hover:bg-emerald-600 text-white px-8 py-4 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg"
                                    >
                                        Book This Tour
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
