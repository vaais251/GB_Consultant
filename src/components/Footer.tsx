import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
                                <span className="text-white font-black text-sm">GB</span>
                            </div>
                            <span className="text-white font-bold text-lg">
                                GB <span className="text-emerald-400">Guide</span>
                            </span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Your premium gateway to the adventurous landscapes and rich culture of Gilgit-Baltistan, Pakistan.
                        </p>
                        <div className="flex gap-3 mt-6">
                            {['facebook', 'instagram', 'twitter'].map((s) => (
                                <div
                                    key={s}
                                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-emerald-400 transition-all cursor-pointer border border-white/5 hover:border-white/10"
                                >
                                    <span className="text-xs font-bold capitalize">{s[0].toUpperCase()}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Explore</h4>
                        <ul className="space-y-3">
                            {[
                                { href: '/destinations', label: 'Destinations' },
                                { href: '/experts', label: 'Our Experts' },
                                { href: '/pricing', label: 'Services & Pricing' },
                                { href: '/#featured', label: 'Featured Guides' },
                            ].map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Support</h4>
                        <ul className="space-y-3">
                            {['Help Center', 'Contact Us', 'Terms of Service', 'Privacy Policy'].map((l) => (
                                <li key={l}>
                                    <span className="text-slate-400 hover:text-emerald-400 text-sm transition-colors cursor-pointer">
                                        {l}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
                        <div className="space-y-3 text-sm text-slate-400">
                            <div className="flex items-start gap-3">
                                <svg className="w-4 h-4 mt-0.5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span>Gilgit-Baltistan, Pakistan</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <svg className="w-4 h-4 mt-0.5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <span>hello@gbguide.pk</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <svg className="w-4 h-4 mt-0.5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <span>+92 345 678 9012</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-xs">
                        © 2026 GB Guide. All rights reserved. Licensed under DTS Pakistan.
                    </p>
                    <p className="text-slate-600 text-xs">
                        Built with ❤️ for Gilgit-Baltistan
                    </p>
                </div>
            </div>
        </footer>
    );
}
