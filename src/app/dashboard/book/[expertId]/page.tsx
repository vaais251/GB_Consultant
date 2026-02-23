'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// ─── Types ───
interface Expert {
    id: string;
    fullName: string;
    email: string;
    expertProfile: {
        photoUrl: string | null;
        bio: string;
        languages: string[];
        baseRate: number;
    } | null;
}

interface TimeSlot {
    hour: number;
    label: string;
    available: boolean;
}

interface PreConsultationData {
    nationality: string;
    travelDateFrom: string;
    travelDateTo: string;
    interests: string[];
    specificQuestions: string;
}

// ─── Step Indicator ───
function StepIndicator({ current }: { current: number }) {
    const steps = ['Expert', 'Date & Time', 'Details', 'Confirm'];
    return (
        <div className="flex items-center gap-2 mb-8">
            {steps.map((label, i) => (
                <div key={label} className="flex items-center gap-2">
                    <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < current
                                ? 'bg-emerald-500 text-white'
                                : i === current
                                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-100'
                                    : 'bg-slate-100 text-slate-400'
                            }`}
                    >
                        {i < current ? '✓' : i + 1}
                    </div>
                    <span className={`text-xs font-medium hidden sm:block ${i <= current ? 'text-slate-900' : 'text-slate-400'}`}>
                        {label}
                    </span>
                    {i < steps.length - 1 && (
                        <div className={`w-8 h-0.5 ${i < current ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                    )}
                </div>
            ))}
        </div>
    );
}

// ─── Interests Options ───
const INTEREST_OPTIONS = [
    'Trekking & Hiking', 'Photography Tours', 'Cultural Heritage',
    'Adventure Sports', 'Wildlife Safari', 'Family Trip',
    'Camping & Stargazing', 'Culinary Experience', 'Mountaineering',
];

export default function BookingFlowPage({ params }: { params: Promise<{ expertId: string }> }) {
    const router = useRouter();
    const [expertId, setExpertId] = useState<string>('');
    const [step, setStep] = useState(0);
    const [expert, setExpert] = useState<Expert | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Step 2: Calendar
    const [selectedDate, setSelectedDate] = useState('');
    const [slots, setSlots] = useState<TimeSlot[]>([]);
    const [selectedHour, setSelectedHour] = useState<number | null>(null);
    const [loadingSlots, setLoadingSlots] = useState(false);

    // Step 3: Pre-consultation form
    const [formData, setFormData] = useState<PreConsultationData>({
        nationality: '',
        travelDateFrom: '',
        travelDateTo: '',
        interests: [],
        specificQuestions: '',
    });

    // Step 4: Result
    const [bookingResult, setBookingResult] = useState<{
        id: string;
        meetingLink: string;
        scheduledAt: string;
        totalAmount: number;
    } | null>(null);
    const [error, setError] = useState('');

    // Resolve params
    useEffect(() => {
        params.then((p) => setExpertId(p.expertId));
    }, [params]);

    // Fetch expert details
    useEffect(() => {
        if (!expertId) return;
        async function fetchExpert() {
            try {
                const res = await fetch(`/api/experts/${expertId}/availability?date=${new Date().toISOString().split('T')[0]}`);
                const data = await res.json();
                // Also fetch expert profile
                const profileRes = await fetch(`/api/experts/${expertId}/availability?date=${new Date().toISOString().split('T')[0]}`);
                const profileData = await profileRes.json();
                // We need a separate fetch for the expert profile
                // For now, let's use a simpler endpoint
                setLoading(false);
                // We'll get expert data in the booking flow
            } catch {
                setError('Failed to load expert');
                setLoading(false);
            }
        }
        // Fetch expert profile directly
        fetch(`/api/experts/${expertId}/profile`)
            .then((r) => r.json())
            .then((data) => {
                if (data.expert) setExpert(data.expert);
                else setError('Expert not found');
                setLoading(false);
            })
            .catch(() => {
                setError('Failed to load expert');
                setLoading(false);
            });
    }, [expertId]);

    // Fetch slots when date changes
    const fetchSlots = useCallback(async (date: string) => {
        if (!expertId || !date) return;
        setLoadingSlots(true);
        setSelectedHour(null);
        try {
            const res = await fetch(`/api/experts/${expertId}/availability?date=${date}`);
            const data = await res.json();
            setSlots(data.slots || []);
        } catch {
            setSlots([]);
        }
        setLoadingSlots(false);
    }, [expertId]);

    useEffect(() => {
        if (selectedDate) fetchSlots(selectedDate);
    }, [selectedDate, fetchSlots]);

    // Generate date options (next 14 days)
    const dateOptions = Array.from({ length: 14 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i + 1);
        return d.toISOString().split('T')[0];
    });

    // Toggle interest
    const toggleInterest = (interest: string) => {
        setFormData((prev) => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter((i) => i !== interest)
                : [...prev.interests, interest],
        }));
    };

    // Submit booking
    const handleSubmit = async () => {
        setSubmitting(true);
        setError('');
        try {
            const scheduledAt = new Date(`${selectedDate}T${selectedHour!.toString().padStart(2, '0')}:00:00Z`);
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    expertId,
                    scheduledAt: scheduledAt.toISOString(),
                    preConsultationForm: formData,
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Booking failed');
            setBookingResult({
                id: data.booking.id,
                meetingLink: data.booking.meetingLink,
                scheduledAt: data.booking.scheduledAt,
                totalAmount: data.booking.totalAmount,
            });
            setStep(4); // Success
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Booking failed';
            setError(message);
        }
        setSubmitting(false);
    };

    // Validation checks
    const canGoStep2 = !!expert;
    const canGoStep3 = !!selectedDate && selectedHour !== null;
    const canGoStep4 = formData.nationality && formData.travelDateFrom && formData.travelDateTo && formData.interests.length > 0;

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    // ─── SUCCESS STATE ───
    if (step === 4 && bookingResult) {
        return (
            <div className="max-w-lg mx-auto text-center py-12">
                <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
                <p className="text-slate-500 mb-8">Your consultation with {expert?.fullName} has been booked successfully.</p>

                <div className="bg-white rounded-2xl border border-slate-100 p-6 text-left space-y-4 mb-8">
                    <div className="flex justify-between">
                        <span className="text-slate-500 text-sm">Date & Time</span>
                        <span className="text-slate-900 text-sm font-medium">
                            {new Date(bookingResult.scheduledAt).toLocaleString('en-US', {
                                weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                            })}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500 text-sm">Duration</span>
                        <span className="text-slate-900 text-sm font-medium">60 minutes</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500 text-sm">Amount Paid</span>
                        <span className="text-emerald-600 text-sm font-bold">${bookingResult.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                        <p className="text-slate-500 text-sm mb-2">Meeting Link</p>
                        <a
                            href={bookingResult.meetingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl text-sm font-mono break-all border border-emerald-100 hover:bg-emerald-100 transition"
                        >
                            {bookingResult.meetingLink}
                        </a>
                    </div>
                </div>

                <div className="flex gap-3 justify-center">
                    <button
                        onClick={() => router.push('/dashboard/bookings')}
                        className="px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition"
                    >
                        View My Bookings
                    </button>
                    <button
                        onClick={() => router.push('/dashboard')}
                        className="px-6 py-3 bg-white text-slate-700 rounded-xl text-sm font-medium border border-slate-200 hover:bg-slate-50 transition"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-xl font-bold text-slate-900 mb-2">Book a Consultation</h1>
            <p className="text-slate-500 text-sm mb-6">Complete these steps to schedule your session.</p>

            <StepIndicator current={step} />

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-6">
                    {error}
                </div>
            )}

            {/* ═══ STEP 0: Confirm Expert ═══ */}
            {step === 0 && expert && (
                <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                    <div className="relative h-48">
                        <Image
                            src={expert.expertProfile?.photoUrl || '/passu-cones.png'}
                            alt={expert.fullName}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                        <div className="absolute bottom-4 left-5">
                            <h2 className="text-white text-xl font-bold">{expert.fullName}</h2>
                            <p className="text-emerald-300 text-sm font-medium">${expert.expertProfile?.baseRate}/hr</p>
                        </div>
                    </div>
                    <div className="p-6">
                        <p className="text-slate-500 text-sm leading-relaxed mb-4">{expert.expertProfile?.bio}</p>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                            {expert.expertProfile?.languages?.map((lang) => (
                                <span key={lang} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                                    {lang}
                                </span>
                            ))}
                        </div>
                        <button
                            onClick={() => setStep(1)}
                            disabled={!canGoStep2}
                            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-sm hover:from-emerald-400 hover:to-teal-400 transition-all shadow-lg shadow-emerald-500/20"
                        >
                            Continue — Select Date & Time
                        </button>
                    </div>
                </div>
            )}

            {/* ═══ STEP 1: Pick Date & Time ═══ */}
            {step === 1 && (
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-1">Select Date & Time</h2>
                    <p className="text-slate-500 text-sm mb-6">Choose from {expert?.fullName}&apos;s available slots.</p>

                    {/* Date Grid */}
                    <div className="mb-6">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Pick a Date</p>
                        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                            {dateOptions.map((d) => {
                                const date = new Date(d + 'T00:00:00');
                                const isSelected = selectedDate === d;
                                return (
                                    <button
                                        key={d}
                                        onClick={() => setSelectedDate(d)}
                                        className={`p-2 rounded-xl text-center transition-all border ${isSelected
                                                ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                                : 'bg-slate-50 text-slate-700 border-slate-100 hover:border-emerald-300'
                                            }`}
                                    >
                                        <p className="text-[10px] font-medium uppercase">
                                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                        </p>
                                        <p className="text-lg font-bold">{date.getDate()}</p>
                                        <p className="text-[10px]">
                                            {date.toLocaleDateString('en-US', { month: 'short' })}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Time Slots */}
                    {selectedDate && (
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Available Time Slots</p>
                            {loadingSlots ? (
                                <div className="flex items-center justify-center py-8">
                                    <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                                </div>
                            ) : slots.length === 0 ? (
                                <div className="text-center py-8 bg-slate-50 rounded-xl">
                                    <p className="text-slate-400 text-sm">No available slots on this day.</p>
                                    <p className="text-slate-400 text-xs mt-1">Try selecting a different date.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                    {slots.map((slot) => (
                                        <button
                                            key={slot.hour}
                                            onClick={() => slot.available && setSelectedHour(slot.hour)}
                                            disabled={!slot.available}
                                            className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all border ${!slot.available
                                                    ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed line-through'
                                                    : selectedHour === slot.hour
                                                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                                        : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
                                                }`}
                                        >
                                            {slot.label.split(' – ')[0]}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex gap-3 mt-8">
                        <button
                            onClick={() => setStep(0)}
                            className="px-5 py-3 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition"
                        >
                            ← Back
                        </button>
                        <button
                            onClick={() => setStep(2)}
                            disabled={!canGoStep3}
                            className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:from-emerald-400 hover:to-teal-400 transition-all shadow-lg shadow-emerald-500/20"
                        >
                            Continue — Fill Details
                        </button>
                    </div>
                </div>
            )}

            {/* ═══ STEP 2: Pre-Consultation Form ═══ */}
            {step === 2 && (
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-1">Pre-Consultation Details</h2>
                    <p className="text-slate-500 text-sm mb-6">Help your expert prepare by sharing your travel plans.</p>

                    <div className="space-y-5">
                        {/* Nationality */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Nationality *</label>
                            <input
                                type="text"
                                value={formData.nationality}
                                onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                                placeholder="e.g., United States"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                            />
                        </div>

                        {/* Travel Dates */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Travel From *</label>
                                <input
                                    type="date"
                                    value={formData.travelDateFrom}
                                    onChange={(e) => setFormData({ ...formData, travelDateFrom: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Travel To *</label>
                                <input
                                    type="date"
                                    value={formData.travelDateTo}
                                    onChange={(e) => setFormData({ ...formData, travelDateTo: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                />
                            </div>
                        </div>

                        {/* Interests */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Interests * <span className="text-slate-400 font-normal">(select at least one)</span></label>
                            <div className="flex flex-wrap gap-2">
                                {INTEREST_OPTIONS.map((interest) => (
                                    <button
                                        key={interest}
                                        type="button"
                                        onClick={() => toggleInterest(interest)}
                                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${formData.interests.includes(interest)
                                                ? 'bg-emerald-500 text-white border-emerald-500'
                                                : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300'
                                            }`}
                                    >
                                        {interest}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Questions */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Specific Questions</label>
                            <textarea
                                value={formData.specificQuestions}
                                onChange={(e) => setFormData({ ...formData, specificQuestions: e.target.value })}
                                placeholder="Any specific questions or requirements for your expert?"
                                rows={3}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 mt-8">
                        <button
                            onClick={() => setStep(1)}
                            className="px-5 py-3 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition"
                        >
                            ← Back
                        </button>
                        <button
                            onClick={() => setStep(3)}
                            disabled={!canGoStep4}
                            className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:from-emerald-400 hover:to-teal-400 transition-all shadow-lg shadow-emerald-500/20"
                        >
                            Continue — Review & Confirm
                        </button>
                    </div>
                </div>
            )}

            {/* ═══ STEP 3: Review & Pay ═══ */}
            {step === 3 && (
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-1">Review & Confirm</h2>
                    <p className="text-slate-500 text-sm mb-6">Please review your booking details before confirming.</p>

                    <div className="space-y-4 mb-8">
                        <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Expert</span>
                                <span className="text-slate-900 text-sm font-medium">{expert?.fullName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Date</span>
                                <span className="text-slate-900 text-sm font-medium">
                                    {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                                        weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
                                    })}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Time</span>
                                <span className="text-slate-900 text-sm font-medium">
                                    {selectedHour?.toString().padStart(2, '0')}:00 UTC (60 min)
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Nationality</span>
                                <span className="text-slate-900 text-sm font-medium">{formData.nationality}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Travel Dates</span>
                                <span className="text-slate-900 text-sm font-medium">{formData.travelDateFrom} → {formData.travelDateTo}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Interests</span>
                                <span className="text-slate-900 text-sm font-medium text-right max-w-[200px]">{formData.interests.join(', ')}</span>
                            </div>
                        </div>

                        {/* Payment Summary */}
                        <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-sm font-medium text-slate-700">Consultation Fee</p>
                                    <p className="text-xs text-slate-500">60-minute session</p>
                                </div>
                                <p className="text-2xl font-bold text-emerald-600">${expert?.expertProfile?.baseRate?.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setStep(2)}
                            className="px-5 py-3 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition"
                        >
                            ← Back
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={submitting}
                            className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-sm disabled:opacity-60 hover:from-emerald-400 hover:to-teal-400 transition-all shadow-lg shadow-emerald-500/20"
                        >
                            {submitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Processing Payment...
                                </span>
                            ) : (
                                `Confirm & Pay $${expert?.expertProfile?.baseRate?.toFixed(2)}`
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
