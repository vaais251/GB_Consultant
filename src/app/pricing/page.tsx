import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Services & Pricing — GB Guide',
    description: 'Transparent pricing for expert consultations, guided tours, and premium packages in Gilgit-Baltistan.',
};

const plans = [
    {
        name: 'Explorer',
        desc: 'Perfect for first-time visitors who need guidance planning their trip.',
        price: 10,
        unit: 'per hour',
        badge: null,
        features: [
            '1-on-1 video consultation',
            'Custom itinerary planning',
            'Local tips & recommendations',
            'Email follow-up support',
            'Basic packing checklist',
        ],
        cta: 'Book Consultation',
        highlight: false,
    },
    {
        name: 'Adventurer',
        desc: 'Our most popular option. Comprehensive guidance with ongoing trip support.',
        price: 25,
        unit: 'per session',
        badge: 'Most Popular',
        features: [
            'Everything in Explorer',
            '60-minute deep-dive session',
            'DTS partner tour matching',
            'Accommodation recommendations',
            'Real-time WhatsApp support',
            'Emergency contact coordination',
        ],
        cta: 'Get Started',
        highlight: true,
    },
    {
        name: 'Premium',
        desc: 'End-to-end trip facilitation with a dedicated expert from start to finish.',
        price: 75,
        unit: 'per day',
        badge: 'Best Value',
        features: [
            'Everything in Adventurer',
            'Dedicated personal guide',
            'Full trip booking & logistics',
            'Airport transfers included',
            'Priority 24/7 support',
            'Photography assistance',
            'Cultural immersion activities',
        ],
        cta: 'Book Premium',
        highlight: false,
    },
];

const addOns = [
    { name: 'Photography Tour Add-on', price: '$30/day', desc: 'Professional photo guidance and location scouting.' },
    { name: 'Cultural Cooking Class', price: '$20/session', desc: 'Learn authentic Balti, Hunzai, or Shina cuisine with a local host.' },
    { name: 'Trekking Equipment Rental', price: '$15/day', desc: 'Quality gear including tents, sleeping bags, and trekking poles.' },
    { name: 'Language Translation', price: '$10/hr', desc: 'Real-time translation in Burushaski, Balti, Shina, or Wakhi.' },
];

export default function PricingPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900" />
                <Image src="/deosai.png" alt="Deosai Plains" fill className="object-cover opacity-20 mix-blend-luminosity" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Transparent Pricing</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-4 leading-tight">
                        Services & <span className="text-emerald-400">Pricing</span>
                    </h1>
                    <p className="text-slate-300 mt-6 text-lg max-w-2xl mx-auto">
                        Simple, honest pricing in USD. No hidden fees. Choose the level of support that fits your adventure.
                    </p>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 ${plan.highlight
                                        ? 'bg-gradient-to-b from-emerald-600 to-teal-600 text-white shadow-2xl shadow-emerald-500/25 scale-[1.03] border-0'
                                        : 'bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-xl'
                                    }`}
                            >
                                {plan.badge && (
                                    <div
                                        className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${plan.highlight
                                                ? 'bg-white text-emerald-600'
                                                : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                            }`}
                                    >
                                        {plan.badge}
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h3 className={`text-xl font-bold ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                                        {plan.name}
                                    </h3>
                                    <p className={`text-sm mt-2 ${plan.highlight ? 'text-emerald-100' : 'text-slate-500'}`}>
                                        {plan.desc}
                                    </p>
                                </div>

                                <div className="mb-8">
                                    <div className="flex items-baseline gap-1">
                                        <span className={`text-5xl font-extrabold ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                                            ${plan.price}
                                        </span>
                                        <span className={`text-sm ${plan.highlight ? 'text-emerald-200' : 'text-slate-400'}`}>
                                            {plan.unit}
                                        </span>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-start gap-3">
                                            <svg
                                                className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-emerald-200' : 'text-emerald-500'
                                                    }`}
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className={`text-sm ${plan.highlight ? 'text-white/90' : 'text-slate-600'}`}>
                                                {f}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/auth"
                                    className={`block w-full text-center py-3.5 rounded-xl text-sm font-semibold transition-all ${plan.highlight
                                            ? 'bg-white text-emerald-600 hover:bg-emerald-50 shadow-lg'
                                            : 'bg-slate-900 text-white hover:bg-emerald-600 shadow-lg shadow-slate-900/10'
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What's Included */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Included Free</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">What Every Plan Gets</h2>
                            <p className="text-slate-500 mt-4 mb-8">
                                Regardless of which tier you choose, every GB Guide client enjoys these baseline guarantees.
                            </p>
                            <div className="space-y-4">
                                {[
                                    'Verified, DTS-licensed expert consultation',
                                    'Secure payment processing via Stripe',
                                    'Pre-consultation intake form',
                                    'Post-session written summary & recommendations',
                                    'Access to our partner tour catalog',
                                    '30-day money-back guarantee',
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-slate-700 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="/hunza-valley.png" alt="Hunza Valley" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Add-on Services */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Add-ons</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">Enhance Your Experience</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {addOns.map((addon) => (
                            <div
                                key={addon.name}
                                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-emerald-200 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.5v15m7.5-7.5h-15" /></svg>
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1">{addon.name}</h4>
                                <p className="text-emerald-600 font-semibold text-sm mb-2">{addon.price}</p>
                                <p className="text-slate-500 text-xs leading-relaxed">{addon.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ-style Trust Strip */}
            <section className="py-16 bg-slate-950">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                        {[
                            { icon: '🔒', title: 'Secure Payments', desc: 'All transactions processed via Stripe with industry-standard encryption.' },
                            { icon: '🛡️', title: '30-Day Guarantee', desc: 'Not satisfied? Get a full refund within 30 days, no questions asked.' },
                            { icon: '✅', title: 'DTS Certified', desc: 'Every expert is verified by the Department of Tourist Services, Pakistan.' },
                        ].map((t) => (
                            <div key={t.title}>
                                <div className="text-3xl mb-3">{t.icon}</div>
                                <h4 className="text-white font-bold mb-2">{t.title}</h4>
                                <p className="text-slate-400 text-sm">{t.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
