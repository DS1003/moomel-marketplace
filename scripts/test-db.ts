import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { Pool, neonConfig } from '@neondatabase/serverless'
import ws from 'ws'
import dotenv from 'dotenv'

dotenv.config()
neonConfig.webSocketConstructor = ws

const connectionString = process.env.DATABASE_URL
const pool = new Pool({ connectionString })
const adapter = new PrismaNeon(pool)
const prisma = new PrismaClient({ adapter })

async function check() {
    try {
        const user = await prisma.user.findUnique({
            where: { email: 'admin@moomel.sn' }
        });
        if (user) {
            console.log('✅ Found admin account in DB');
            console.log('Email:', user.email);
            console.log('Name:', user.name);
            console.log('Role:', user.role);
        } else {
            console.log('❌ Admin account NOT found');
        }
    } catch (err) {
        console.error('❌ DB connection error:', err);
    }
}

check()
    .catch(console.error)
    .finally(() => {
        prisma.$disconnect();
        pool.end();
    });
