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
            <section className="relative pt-32 pb-24 overflow-hidden">
                <div className="absolute inset-0 bg-slate-950" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950/80 to-slate-950" />
                <Image src="/deosai.png" alt="Deosai Plains" fill className="object-cover opacity-30 mix-blend-screen animate-fade-in" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-950/40 to-slate-950/20" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
                    <div className="inline-flex items-center gap-2.5 bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 shadow-2xl mb-8 animate-fade-in-up">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
                        <span className="text-xs font-semibold text-emerald-50 uppercase tracking-wider">
                            Cost-Effective Plans
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mt-4 leading-[1.1] drop-shadow-2xl animate-fade-in-up delay-100">
                        Services & <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">Pricing</span>
                    </h1>
                    <p className="text-slate-300 mt-8 text-xl max-w-3xl mx-auto leading-relaxed font-light drop-shadow animate-fade-in-up delay-200">
                        Simple, honest pricing in USD. No hidden fees. Choose the level of support that fits your adventure constraints.
                    </p>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-32 bg-slate-50 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-8">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative rounded-[2.5rem] p-10 flex flex-col transition-all duration-500 group ${plan.highlight
                                    ? 'bg-gradient-to-b from-emerald-600 to-teal-700 text-white shadow-2xl shadow-emerald-900/20 scale-100 md:scale-105 z-10 border border-emerald-500/50'
                                    : 'bg-white border border-slate-200/60 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-900/5 hover:-translate-y-2'
                                    }`}
                            >
                                {plan.badge && (
                                    <div
                                        className={`absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg ${plan.highlight
                                            ? 'bg-gradient-to-r from-amber-200 to-yellow-400 text-amber-950'
                                            : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                            }`}
                                    >
                                        {plan.badge}
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className={`text-2xl font-black tracking-tight ${plan.highlight ? 'text-white drop-shadow-sm' : 'text-slate-900'}`}>
                                        {plan.name}
                                    </h3>
                                    <p className={`text-[15px] mt-3 leading-relaxed ${plan.highlight ? 'text-emerald-50 font-medium' : 'text-slate-500'}`}>
                                        {plan.desc}
                                    </p>
                                </div>

                                <div className="mb-10">
                                    <div className="flex items-baseline gap-1.5">
                                        <span className={`text-6xl font-black tracking-tighter ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                                            ${plan.price}
                                        </span>
                                        <span className={`text-sm font-semibold uppercase tracking-wider ${plan.highlight ? 'text-emerald-200' : 'text-slate-400'}`}>
                                            /{plan.unit.split(' ')[1]}
                                        </span>
                                    </div>
                                </div>

                                <div className={`h-px w-full mb-8 ${plan.highlight ? 'bg-emerald-400/30' : 'bg-slate-100'}`} />

                                <ul className="space-y-5 mb-10 flex-1">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-start gap-3">
                                            <div className={`mt-0.5 rounded-full p-1 flex-shrink-0 ${plan.highlight ? 'bg-emerald-400/20 text-emerald-100' : 'bg-emerald-50 text-emerald-500'}`}>
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className={`text-[15px] font-medium leading-relaxed ${plan.highlight ? 'text-white' : 'text-slate-700'}`}>
                                                {f}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/auth"
                                    className={`block w-full text-center py-4 rounded-full text-base font-bold transition-all shadow-lg hover:-translate-y-1 ${plan.highlight
                                        ? 'bg-white text-emerald-700 hover:bg-slate-50 shadow-black/10 hover:shadow-xl'
                                        : 'bg-slate-900 text-white hover:bg-emerald-600 shadow-slate-900/10 hover:shadow-emerald-600/30'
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
            <section className="py-32 bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-emerald-50/50 rounded-full blur-[100px] -z-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Included Free</span>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">What Every Plan Gets</h2>
                            <p className="text-slate-600 mt-6 mb-10 text-lg leading-relaxed">
                                Regardless of which tier you choose, every GB Guide client enjoys these baseline guarantees. Your peace of mind is our priority.
                            </p>
                            <div className="space-y-6">
                                {[
                                    'Verified, DTS-licensed expert consultation',
                                    'Secure payment processing via Stripe',
                                    'Pre-consultation intake form',
                                    'Post-session written summary & recommendations',
                                    'Access to our partner tour catalog',
                                    '30-day money-back guarantee',
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0 shadow-sm">
                                            <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-slate-700 text-base font-semibold">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50 group">
                            <Image src="/hunza-valley.png" alt="Hunza Valley" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Add-on Services */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Add-ons</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">Enhance Your Experience</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {addOns.map((addon) => (
                            <div
                                key={addon.name}
                                className="bg-white rounded-[2rem] p-8 border border-slate-200/60 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-900/5 transition-all duration-300 hover:-translate-y-1 relative group"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                                <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" /></svg>
                                </div>
                                <h4 className="font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">{addon.name}</h4>
                                <p className="text-emerald-600 font-black text-lg mb-3 tracking-tight">{addon.price}</p>
                                <p className="text-slate-500 text-[15px] leading-relaxed">{addon.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ-style Trust Strip */}
            <section className="py-20 bg-slate-950 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950" />
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
                        {[
                            { icon: '🔒', title: 'Secure Payments', desc: 'All transactions processed via Stripe with industry-standard encryption.' },
                            { icon: '🛡️', title: '30-Day Guarantee', desc: 'Not satisfied? Get a full refund within 30 days, no questions asked.' },
                            { icon: '✅', title: 'DTS Certified', desc: 'Every expert is verified by the Department of Tourist Services, Pakistan.' },
                        ].map((t) => (
                            <div key={t.title} className="pt-10 md:pt-0 md:px-10 first:pt-0">
                                <div className="w-16 h-16 mx-auto rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-3xl mb-6 shadow-xl">
                                    {t.icon}
                                </div>
                                <h4 className="text-white font-bold text-xl mb-3">{t.title}</h4>
                                <p className="text-slate-400 text-[15px] leading-relaxed">{t.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
