'use client';

import { useState } from 'react';
import Image from 'next/image';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

type AuthMode = 'login' | 'register';

export default function AuthPage() {
    const router = useRouter();
    const [mode, setMode] = useState<AuthMode>('login');
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [form, setForm] = useState({
        fullName: '',
        email: '',
        password: '',
        country: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            if (mode === 'register') {
                const res = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(form),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Registration failed.');
                setSuccess('Account created! Signing you in…');
                // Auto sign-in after registration
                const signInRes = await signIn('credentials', {
                    email: form.email,
                    password: form.password,
                    redirect: false,
                });
                if (signInRes?.error) throw new Error('Login after registration failed.');
                router.push('/');
            } else {
                const res = await signIn('credentials', {
                    email: form.email,
                    password: form.password,
                    redirect: false,
                });
                if (res?.error) throw new Error('Invalid email or password.');
                router.push('/');
            }
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Something went wrong.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        setGoogleLoading(true);
        await signIn('google', { callbackUrl: '/' });
    };

    return (
        <div className="min-h-screen flex">
            {/* ── Left Panel: Auth Form ── */}
            <div className="flex-1 flex flex-col justify-center items-center px-4 sm:px-8 lg:px-12 bg-slate-950 relative z-10 py-12">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="mb-10">
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                                <span className="text-white font-black text-sm">GB</span>
                            </div>
                            <span className="text-white font-bold text-xl tracking-tight">
                                GB <span className="text-emerald-400">Guide</span>
                            </span>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
                            {mode === 'login' ? 'Welcome back' : 'Create your account'}
                        </h1>
                        <p className="text-slate-400 text-sm">
                            {mode === 'login'
                                ? 'Sign in to continue your adventure.'
                                : 'Join thousands exploring Gilgit-Baltistan.'}
                        </p>
                    </div>

                    {/* Google OAuth Button */}
                    <button
                        id="btn-google-auth"
                        onClick={handleGoogle}
                        disabled={googleLoading}
                        className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-slate-700 bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:border-slate-600 transition-all duration-200 mb-6 disabled:opacity-60"
                    >
                        {googleLoading ? (
                            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                        )}
                        Continue with Google
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-px bg-slate-800" />
                        <span className="text-slate-500 text-xs">or</span>
                        <div className="flex-1 h-px bg-slate-800" />
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {mode === 'register' && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Full Name</label>
                                    <input
                                        id="input-fullName"
                                        name="fullName"
                                        type="text"
                                        required
                                        value={form.fullName}
                                        onChange={handleChange}
                                        placeholder="Ali Hassan"
                                        className="w-full bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Country</label>
                                    <input
                                        id="input-country"
                                        name="country"
                                        type="text"
                                        value={form.country}
                                        onChange={handleChange}
                                        placeholder="Pakistan"
                                        className="w-full bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Email Address</label>
                            <input
                                id="input-email"
                                name="email"
                                type="email"
                                required
                                value={form.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Password</label>
                            <input
                                id="input-password"
                                name="password"
                                type="password"
                                required
                                minLength={8}
                                value={form.password}
                                onChange={handleChange}
                                placeholder={mode === 'register' ? 'Min. 8 characters' : '••••••••'}
                                className="w-full bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                            />
                        </div>

                        {/* Error / Success messages */}
                        {error && (
                            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                {success}
                            </div>
                        )}

                        <button
                            id="btn-submit-auth"
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 text-sm flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : mode === 'login' ? (
                                'Sign In'
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    {/* Mode Toggle */}
                    <p className="mt-6 text-center text-slate-500 text-sm">
                        {mode === 'login' ? (
                            <>
                                Don&apos;t have an account?{' '}
                                <button
                                    id="btn-switch-to-register"
                                    onClick={() => { setMode('register'); setError(''); }}
                                    className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                                >
                                    Create one
                                </button>
                            </>
                        ) : (
                            <>
                                Already have an account?{' '}
                                <button
                                    id="btn-switch-to-login"
                                    onClick={() => { setMode('login'); setError(''); }}
                                    className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                                >
                                    Sign in
                                </button>
                            </>
                        )}
                    </p>

                    <p className="mt-8 text-center text-slate-700 text-xs">
                        By continuing, you agree to our{' '}
                        <span className="text-slate-500 hover:text-slate-400 cursor-pointer">Terms of Service</span>
                        {' '}and{' '}
                        <span className="text-slate-500 hover:text-slate-400 cursor-pointer">Privacy Policy</span>.
                    </p>
                </div>
            </div>

            {/* ── Right Panel: Landscape Image ── */}
            <div className="hidden lg:flex flex-1 relative overflow-hidden">
                {/* Background image */}
                <Image
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000"
                    alt="Passu Cones, Gilgit-Baltistan"
                    fill
                    className="object-cover -z-10"
                    priority
                />
                {/* Dark gradient overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 to-transparent pointer-events-none" />

                {/* Overlay Content */}
                <div className="absolute bottom-12 left-10 right-10 text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 mb-4">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-medium text-slate-200">Explore Gilgit-Baltistan</span>
                    </div>
                    <h2 className="text-4xl font-extrabold leading-tight mb-3 drop-shadow-lg">
                        Where Every Peak<br />
                        <span className="text-emerald-400">Tells a Story</span>
                    </h2>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
                        Connect with certified local experts and experience the majestic landscapes
                        of the Karakoram, Himalaya, and Hindu Kush ranges.
                    </p>

                    {/* Stats Row */}
                    <div className="flex items-center gap-6 mt-6">
                        <div>
                            <p className="text-2xl font-bold text-white">500+</p>
                            <p className="text-xs text-slate-400">Local Experts</p>
                        </div>
                        <div className="w-px h-8 bg-slate-700" />
                        <div>
                            <p className="text-2xl font-bold text-white">50+</p>
                            <p className="text-xs text-slate-400">Destinations</p>
                        </div>
                        <div className="w-px h-8 bg-slate-700" />
                        <div>
                            <p className="text-2xl font-bold text-white">4.9★</p>
                            <p className="text-xs text-slate-400">Average Rating</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
