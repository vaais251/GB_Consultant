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
        image: '/hunza-valley.png',
        highlights: ['Baltit Fort', 'Eagle\'s Nest', 'Attabad Lake', 'Karimabad Bazaar', 'Borith Lake'],
        description:
            'Hunza Valley is a paradise nestled between the Karakoram Range — famous for its ancient forts, blooming apricot orchards, and the legendary Karakoram Highway. A must-visit for culture, photography, and trekking.',
    },
    {
        name: 'Skardu',
        tagline: 'Gateway to K2 & the Giants',
        image: '/skardu.png',
        highlights: ['Shangrila Resort', 'Upper Kachura Lake', 'Shigar Fort', 'Satpara Lake', 'Manthal Buddha Rock'],
        description:
            'Skardu is the launchpad for the world\'s most iconic treks — K2 Base Camp, Concordia, and the Baltoro Glacier. Surrounded by turquoise lakes and towering 8000ers, it\'s pure adventure.',
    },
    {
        name: 'Fairy Meadows',
        tagline: 'The Meadow Beneath the Killer Mountain',
        image: '/fairy-meadows.png',
        highlights: ['Nanga Parbat Base Camp', 'Alpine Meadows', 'Beyal Camp', 'Rupal Valley', 'Star Gazing'],
        description:
            'Perched at 3,300m, Fairy Meadows is a lush alpine plateau offering jaw-dropping views of Nanga Parbat — the world\'s 9th highest peak. A haven for trekkers and nature lovers.',
    },
    {
        name: 'Deosai National Park',
        tagline: 'The Land of Giants',
        image: '/deosai.png',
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
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900" />
                <Image src="/skardu.png" alt="Skardu" fill className="object-cover opacity-25 mix-blend-luminosity" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Explore GB</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 leading-tight">
                        Destinations & <span className="text-emerald-400">Partner Tours</span>
                    </h1>
                    <p className="text-slate-300 mt-6 text-lg max-w-2xl mx-auto">
                        Immerse yourself in the breathtaking regions of Gilgit-Baltistan — from ancient Silk Road towns to the base of the world&apos;s mightiest peaks.
                    </p>
                </div>
            </section>

            {/* Regions Grid */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Iconic Regions</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">Explore Gilgit-Baltistan</h2>
                    </div>

                    <div className="space-y-16">
                        {regions.map((region, i) => (
                            <div
                                key={region.name}
                                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:direction-rtl' : ''
                                    }`}
                            >
                                {/* Image — alternate sides */}
                                <div className={`relative h-80 lg:h-[420px] rounded-3xl overflow-hidden shadow-2xl ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <Image src={region.image} alt={region.name} fill className="object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                                    <div className="absolute top-5 left-5">
                                        <span className="inline-block bg-white/10 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/20">
                                            {region.tagline}
                                        </span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                                    <h3 className="text-3xl font-extrabold text-slate-900 mb-4">{region.name}</h3>
                                    <p className="text-slate-500 leading-relaxed mb-6">{region.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {region.highlights.map((h) => (
                                            <span
                                                key={h}
                                                className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-medium shadow-sm"
                                            >
                                                📍 {h}
                                            </span>
                                        ))}
                                    </div>
                                    <Link
                                        href="/auth"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-sm font-medium transition-all"
                                    >
                                        Plan Your Trip
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partner Tours */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">DTS Licensed</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">Partner Tour Packages</h2>
                        <p className="text-slate-500 mt-4 max-w-xl mx-auto">
                            Curated multi-day tours operated by DTS-licensed partners. All prices include accommodation, transport, and expert guidance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {partnerTours.map((tour) => (
                            <div
                                key={tour.name}
                                className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                                            {tour.name}
                                        </h3>
                                        <p className="text-slate-400 text-xs mt-1">{tour.operator}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-emerald-600">{tour.price}</p>
                                        <p className="text-slate-400 text-xs">per person</p>
                                    </div>
                                </div>

                                <div className="inline-block bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full border border-emerald-100 mb-4">
                                    📍 {tour.region}
                                </div>

                                <div className="grid grid-cols-2 gap-2 mb-6">
                                    {tour.highlights.map((h) => (
                                        <div key={h} className="flex items-center gap-2 text-slate-500 text-sm">
                                            <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                                            {h}
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href="/auth"
                                    className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-500 text-sm font-semibold transition-colors"
                                >
                                    Book This Tour
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
