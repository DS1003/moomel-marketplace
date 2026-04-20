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
    const users = await prisma.user.findMany({
        select: { email: true, role: true, name: true }
    });
    console.log('--- ALL USERS ---');
    console.log(users);

}

check()
    .catch(console.error)
    .finally(() => {
        prisma.$disconnect();
        pool.end();
    });
