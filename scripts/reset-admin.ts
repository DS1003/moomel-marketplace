import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const prisma = new PrismaClient();

async function resetAdmin() {
    const email = 'admin@moomel.sn';
    const password = 'Admin@Moomel2026';
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log(`Checking for admin: ${email}`);
    console.log(`DATABASE_URL present: ${!!process.env.DATABASE_URL}`);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            password: hashedPassword,
            role: 'ADMIN',
            name: 'Administrateur Moomel'
        },
        create: {
            email,
            name: 'Administrateur Moomel',
            password: hashedPassword,
            role: 'ADMIN',
        },
    });

    console.log('✅ Admin account reset/verified!');
    console.log('Email:', user.email);
    console.log('Role:', user.role);
}

resetAdmin()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
