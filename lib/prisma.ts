import { PrismaClient } from '@prisma/client'

// PrismaClient is a singleton. This avoids having multiple instances 
// of Prisma Client in development due to hot reloading.
const prismaClientSingleton = () => {
    return new PrismaClient()
}

declare global {
    var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma
