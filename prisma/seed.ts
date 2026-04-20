import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
    console.log('Seeding database...');

    const connectionString = process.env.DATABASE_URL;
    const pool = new pg.Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    const prisma = new PrismaClient({ adapter });

    try {
        // 0. Admin Account
        const adminPassword = await bcrypt.hash('Admin@Moomel2026', 10);
        await prisma.user.upsert({
            where: { email: 'admin@moomel.sn' },
            update: {},
            create: {
                email: 'admin@moomel.sn',
                name: 'Administrateur Moomel',
                password: adminPassword,
                role: 'ADMIN',
            },
        });
        console.log('Admin account seeded: admin@moomel.sn / Admin@Moomel2026');

        // 1. Categories
        const categories = [
            { name: 'Soins Visage', slug: 'visage' },
            { name: 'Corps & Bain', slug: 'corps' },
            { name: 'Cheveux', slug: 'cheveux' },
            { name: 'Huiles Précieuses', slug: 'huiles' },
            { name: 'Savons Artisanaux', slug: 'savons' },
        ];

        for (const cat of categories) {
            await prisma.category.upsert({
                where: { slug: cat.slug },
                update: {},
                create: cat,
            });
        }
        console.log('Categories seeded.');

        // 2. Sample Seller
        const hashedPassword = await bcrypt.hash('password123', 10);
        const seller = await prisma.user.upsert({
            where: { email: 'vendeur@moomel.sn' },
            update: {},
            create: {
                email: 'vendeur@moomel.sn',
                name: 'Moussa Diagne',
                password: hashedPassword,
                role: 'SELLER',
                shop: {
                    create: {
                        name: 'BioSénégal Terroir',
                        description: 'Le meilleur des produits naturels du Sénégal, faits à la main avec amour.',
                    },
                },
            },
            include: { shop: true },
        });
        console.log('Sample seller seeded.');

        // 3. Products
        const visageCategory = await prisma.category.findUnique({ where: { slug: 'visage' } });
        const huilesCategory = await prisma.category.findUnique({ where: { slug: 'huiles' } });
        const savonsCategory = await prisma.category.findUnique({ where: { slug: 'savons' } });

        const products = [
            {
                name: 'Sérum Éclat Moringa',
                description: 'Un sérum puissant riche en antioxydants pour revitaliser votre peau.',
                price: 12500,
                stock: 24,
                images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974'],
                shopId: seller.shop!.id,
                categoryId: visageCategory?.id,
            },
            {
                name: 'Huile de Baobab Pure',
                description: 'Huile de baobab 100% naturelle, pressée à froid, idéale pour les cheveux et la peau.',
                price: 15000,
                stock: 45,
                images: ['https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=1780'],
                shopId: seller.shop!.id,
                categoryId: huilesCategory?.id,
            },
            {
                name: 'Savon Noir au Curcuma',
                description: 'Savon noir traditionnel enrichi au curcuma pour un teint unifié.',
                price: 3500,
                stock: 100,
                images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053'],
                shopId: seller.shop!.id,
                categoryId: savonsCategory?.id,
            },
            {
                name: 'Shampoing Doux à l’Hibiscus',
                description: 'Nettoie en douceur tout en apportant brillance et force aux cheveux.',
                price: 6000,
                stock: 30,
                images: ['https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1935'],
                shopId: seller.shop!.id,
                categoryId: await prisma.category.findUnique({ where: { slug: 'cheveux' } }).then(c => c?.id),
            },
        ];

        // Clear existing products for this seller to avoid duplicates
        await prisma.product.deleteMany({ where: { shopId: seller.shop!.id } });

        for (const product of products) {
            await prisma.product.create({
                data: product,
            });
        }
        console.log('Products seeded.');

        console.log('Seeding completed successfully.');
    } finally {
        await prisma.$disconnect();
        await pool.end();
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    });
