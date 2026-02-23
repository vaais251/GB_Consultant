// GET /api/experts/[id]/availability?date=2026-03-01
// Returns available 1-hour time slots for the given date
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: expertId } = await params;
        const { searchParams } = new URL(req.url);
        const dateStr = searchParams.get('date');

        if (!dateStr) {
            return NextResponse.json({ error: 'date query param required (YYYY-MM-DD)' }, { status: 400 });
        }

        // Verify expert exists and is active
        const expert = await prisma.user.findUnique({
            where: { id: expertId },
            include: { expertProfile: true },
        });

        if (!expert || expert.role !== 'EXPERT' || !expert.expertProfile?.isActive) {
            return NextResponse.json({ error: 'Expert not found or inactive' }, { status: 404 });
        }

        // Get the day of week for the requested date
        const requestedDate = new Date(dateStr + 'T00:00:00Z');
        const dayOfWeek = requestedDate.getUTCDay(); // 0=Sun … 6=Sat

        // Fetch expert's availability slots for this day of week
        const availabilitySlots = await prisma.expertAvailability.findMany({
            where: { expertId, dayOfWeek },
            orderBy: { startHour: 'asc' },
        });

        if (availabilitySlots.length === 0) {
            return NextResponse.json({ slots: [], message: 'Expert has no availability on this day' });
        }

        // Get existing bookings for this date to exclude them
        const dayStart = new Date(dateStr + 'T00:00:00Z');
        const dayEnd = new Date(dateStr + 'T23:59:59Z');

        const existingBookings = await prisma.booking.findMany({
            where: {
                expertId,
                scheduledAt: { gte: dayStart, lte: dayEnd },
                status: { in: ['PENDING', 'CONFIRMED'] },
            },
            select: { scheduledAt: true, durationMinutes: true },
        });

        // Build booked hours set
        const bookedHours = new Set<number>();
        for (const booking of existingBookings) {
            const hour = booking.scheduledAt.getUTCHours();
            // Mark each hour block as booked based on duration
            const blocks = Math.ceil(booking.durationMinutes / 60);
            for (let i = 0; i < blocks; i++) {
                bookedHours.add(hour + i);
            }
        }

        // Generate available 1-hour slots
        const slots: { hour: number; label: string; available: boolean }[] = [];
        for (const slot of availabilitySlots) {
            for (let h = slot.startHour; h < slot.endHour; h++) {
                const isBooked = bookedHours.has(h);
                const label = `${h.toString().padStart(2, '0')}:00 – ${(h + 1).toString().padStart(2, '0')}:00 UTC`;
                slots.push({ hour: h, label, available: !isBooked });
            }
        }

        return NextResponse.json({
            expertId,
            date: dateStr,
            dayOfWeek,
            slots,
            baseRate: expert.expertProfile.baseRate,
        });
    } catch (error) {
        console.error('Availability error:', error);
        return NextResponse.json({ error: 'Failed to fetch availability' }, { status: 500 });
    }
}
