import prisma from '../lib/prisma';
import bcrypt from 'bcryptjs';

async function checkAdmin() {
    const email = 'admin@moomel.sn';
    const user = await prisma.user.findUnique({
        where: { email: email.toLowerCase() }
    });

    if (!user) {
        console.log(`User ${email} NOT FOUND in database.`);
        return;
    }

    console.log(`User found: ${user.name} (${user.role})`);

    const testPass = 'Admin@Moomel2026';
    const isMatch = await bcrypt.compare(testPass, user.password || '');
    console.log(`Password match for ${testPass}: ${isMatch}`);
}

checkAdmin()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
