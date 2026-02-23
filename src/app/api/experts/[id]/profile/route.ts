// GET /api/experts/[id]/profile — returns expert details
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const expert = await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                fullName: true,
                email: true,
                expertProfile: {
                    select: {
                        photoUrl: true,
                        bio: true,
                        languages: true,
                        baseRate: true,
                        isActive: true,
                    },
                },
            },
        });

        if (!expert || !expert.expertProfile?.isActive) {
            return NextResponse.json({ error: 'Expert not found' }, { status: 404 });
        }

        return NextResponse.json({ expert });
    } catch (error) {
        console.error('Profile fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch expert' }, { status: 500 });
    }
}
