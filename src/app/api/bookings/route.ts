// POST /api/bookings — Create a new booking
// GET  /api/bookings — List authenticated user's bookings
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import {
    generateMeetingLink,
    sendBookingConfirmationEmail,
    createCalendarInvite,
} from '@/lib/mock-services';

export async function POST(req: NextRequest) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        const { expertId, scheduledAt, preConsultationForm } = body;

        // Validate required fields
        if (!expertId || !scheduledAt || !preConsultationForm) {
            return NextResponse.json(
                { error: 'expertId, scheduledAt, and preConsultationForm are required' },
                { status: 400 }
            );
        }

        // Verify expert exists and is active
        const expert = await prisma.user.findUnique({
            where: { id: expertId },
            include: { expertProfile: true },
        });

        if (!expert || expert.role !== 'EXPERT' || !expert.expertProfile?.isActive) {
            return NextResponse.json({ error: 'Expert not found or inactive' }, { status: 404 });
        }

        // Check the slot isn't already booked
        const slotDate = new Date(scheduledAt);
        const slotEnd = new Date(slotDate.getTime() + 60 * 60 * 1000); // +1 hour

        const conflict = await prisma.booking.findFirst({
            where: {
                expertId,
                scheduledAt: { gte: slotDate, lt: slotEnd },
                status: { in: ['PENDING', 'CONFIRMED'] },
            },
        });

        if (conflict) {
            return NextResponse.json({ error: 'This time slot is no longer available' }, { status: 409 });
        }

        const totalAmount = expert.expertProfile.baseRate;

        // ─── Mock Payment ───
        console.log(`[MOCK] 💳 Processing payment of $${totalAmount} for ${session.user.name}...`);
        console.log(`[MOCK] ✅ Payment successful (mock)`);

        // ─── Generate Meeting Link ───
        const meetingLink = generateMeetingLink();

        // ─── Create Booking ───
        const booking = await prisma.booking.create({
            data: {
                clientId: session.user.id,
                expertId,
                scheduledAt: slotDate,
                durationMinutes: 60,
                status: 'CONFIRMED',
                paymentStatus: 'PAID',
                totalAmount,
                preConsultationForm,
                meetingLink,
            },
            include: {
                expert: { select: { fullName: true, email: true } },
                client: { select: { fullName: true, email: true } },
            },
        });

        // ─── Post-Booking Automation ───
        const emailData = {
            clientName: booking.client.fullName,
            clientEmail: booking.client.email,
            expertName: booking.expert.fullName,
            expertEmail: booking.expert.email,
            scheduledAt: slotDate,
            durationMinutes: 60,
            meetingLink,
            totalAmount,
        };

        sendBookingConfirmationEmail(emailData);
        createCalendarInvite(emailData);

        return NextResponse.json(
            {
                message: 'Booking confirmed!',
                booking: {
                    id: booking.id,
                    scheduledAt: booking.scheduledAt,
                    durationMinutes: booking.durationMinutes,
                    status: booking.status,
                    paymentStatus: booking.paymentStatus,
                    totalAmount: booking.totalAmount,
                    meetingLink: booking.meetingLink,
                    expert: booking.expert,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error('Booking creation error:', error);
        return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const bookings = await prisma.booking.findMany({
            where: {
                OR: [
                    { clientId: session.user.id },
                    { expertId: session.user.id },
                ],
            },
            include: {
                expert: {
                    select: { fullName: true, email: true, expertProfile: { select: { photoUrl: true, baseRate: true } } },
                },
                client: {
                    select: { fullName: true, email: true },
                },
            },
            orderBy: { scheduledAt: 'desc' },
        });

        return NextResponse.json({ bookings });
    } catch (error) {
        console.error('Bookings fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
    }
}
