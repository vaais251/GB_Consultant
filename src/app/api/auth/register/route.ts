// app/api/auth/register/route.ts — User Registration Endpoint
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
    try {
        const { fullName, email, password, country } = await req.json();

        // Validation
        if (!fullName || !email || !password) {
            return NextResponse.json(
                { error: 'Full name, email, and password are required.' },
                { status: 400 }
            );
        }

        if (password.length < 8) {
            return NextResponse.json(
                { error: 'Password must be at least 8 characters long.' },
                { status: 400 }
            );
        }

        // Check for existing user
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            return NextResponse.json(
                { error: 'An account with this email already exists.' },
                { status: 409 }
            );
        }

        // Hash password with bcrypt (12 salt rounds)
        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await prisma.user.create({
            data: {
                fullName,
                email,
                password: hashedPassword,
                country: country || null,
                role: 'CLIENT',
            },
            select: { id: true, email: true, fullName: true, role: true },
        });

        return NextResponse.json(
            { message: 'Account created successfully.', user },
            { status: 201 }
        );
    } catch (err) {
        console.error('[REGISTER_ERROR]', err);
        return NextResponse.json(
            { error: 'Internal server error.' },
            { status: 500 }
        );
    }
}
