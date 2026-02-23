// prisma/seed.ts — Seed expert profiles for the GB Guide
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import 'dotenv/config';

async function main() {
    const connectionString = process.env.DATABASE_URL!;
    const adapter = new PrismaPg({ connectionString });
    const prisma = new PrismaClient({ adapter } as any);

    console.log('🌱 Seeding GB Guide database...');
    console.log(`   Using: ${connectionString.replace(/:[^:@]+@/, ':***@')}`);

    // Create expert users with profiles
    const experts = [
        {
            fullName: 'Karim Shah',
            email: 'karim@gbguide.pk',
            country: 'Pakistan',
            bio: 'Born and raised in Hunza Valley, I have spent 15+ years guiding trekkers across the Karakoram. From K2 Base Camp to the ancient Silk Road trails, I bring deep local knowledge and certified mountaineering expertise to every expedition.',
            languages: ['English', 'Urdu', 'Burushaski', 'Wakhi'],
            baseRate: 12,
            photoUrl: '/passu-cones.png',
        },
        {
            fullName: 'Fatima Baig',
            email: 'fatima@gbguide.pk',
            country: 'Pakistan',
            bio: 'A cultural heritage specialist from Skardu, I specialize in immersive cultural tours covering Tibetan Buddhist heritage, rock art sites, and the unique Balti cuisine. Perfect for travelers seeking authentic cultural immersion.',
            languages: ['English', 'Urdu', 'Balti'],
            baseRate: 10,
            photoUrl: '/skardu.png',
        },
        {
            fullName: 'Ali Raza Nagar',
            email: 'ali@gbguide.pk',
            country: 'Pakistan',
            bio: 'An adventure sports expert certified in mountaineering, rock climbing, and whitewater rafting. Based in Gilgit, I organize adrenaline-packed expeditions to Deosai Plains, Naltar Valley, and beyond.',
            languages: ['English', 'Urdu', 'Shina'],
            baseRate: 15,
            photoUrl: '/fairy-meadows.png',
        },
        {
            fullName: 'Zarina Hunzai',
            email: 'zarina@gbguide.pk',
            country: 'Pakistan',
            bio: 'A certified eco-tourism guide with a passion for sustainable travel. I lead small-group tours through Fairy Meadows, Deosai, and remote Shimshal Valley — focusing on responsible tourism that benefits local communities.',
            languages: ['English', 'Urdu', 'Burushaski'],
            baseRate: 11,
            photoUrl: '/hunza-valley.png',
        },
        {
            fullName: 'Hassan Sher',
            email: 'hassan@gbguide.pk',
            country: 'Pakistan',
            bio: 'Professional photographer and travel guide with 10+ years of experience in Gilgit-Baltistan. I curate photography-focused tours to capture the best of the Karakoram — from golden hour at Passu Cones to stargazing at Deosai.',
            languages: ['English', 'Urdu', 'Wakhi', 'Shina'],
            baseRate: 18,
            photoUrl: '/deosai.png',
        },
        {
            fullName: 'Mehnaz Gilgiti',
            email: 'mehnaz@gbguide.pk',
            country: 'Pakistan',
            bio: 'Specializing in family-friendly and accessible tours across GB. I design comfortable yet adventurous itineraries for families, seniors, and first-time visitors to the northern areas. Your safety and wonder are my priority.',
            languages: ['English', 'Urdu', 'Shina', 'Khowar'],
            baseRate: 10,
            photoUrl: '/passu-cones.png',
        },
    ];

    for (const expert of experts) {
        const hashedPassword = await bcrypt.hash('Expert123!', 12);

        // Check if user exists
        const existing = await prisma.user.findUnique({ where: { email: expert.email } });
        if (existing) {
            console.log(`  ⏭️  Expert: ${expert.fullName} (already exists)`);
            continue;
        }

        const user = await prisma.user.create({
            data: {
                fullName: expert.fullName,
                email: expert.email,
                password: hashedPassword,
                country: expert.country,
                role: 'EXPERT',
                expertProfile: {
                    create: {
                        bio: expert.bio,
                        languages: expert.languages,
                        baseRate: expert.baseRate,
                        photoUrl: expert.photoUrl,
                        isActive: true,
                    },
                },
            },
        });

        // Create availability: Mon–Sat, 9am–5pm UTC
        for (let day = 1; day <= 6; day++) {
            await prisma.expertAvailability.create({
                data: { expertId: user.id, dayOfWeek: day, startHour: 9, endHour: 17 },
            });
        }

        console.log(`  ✅ Expert: ${expert.fullName} (+ availability Mon-Sat 9-17 UTC)`);
    }

    // Create admin
    const adminExists = await prisma.user.findUnique({ where: { email: 'admin@gbguide.pk' } });
    if (!adminExists) {
        const adminPassword = await bcrypt.hash('Admin123!', 12);
        await prisma.user.create({
            data: {
                fullName: 'GB Admin',
                email: 'admin@gbguide.pk',
                password: adminPassword,
                country: 'Pakistan',
                role: 'ADMIN',
            },
        });
        console.log('  ✅ Admin: admin@gbguide.pk');
    }

    // Create sample client
    const clientExists = await prisma.user.findUnique({ where: { email: 'traveler@example.com' } });
    if (!clientExists) {
        const clientPassword = await bcrypt.hash('Client123!', 12);
        await prisma.user.create({
            data: {
                fullName: 'Sarah Thompson',
                email: 'traveler@example.com',
                password: clientPassword,
                country: 'United States',
                role: 'CLIENT',
            },
        });
        console.log('  ✅ Client: traveler@example.com');
    }

    console.log('\n🎉 Seeding complete!');
    await prisma.$disconnect();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
