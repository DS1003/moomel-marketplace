'use server';

import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// Middleware / auth check helper for server actions
async function requireAdmin() {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'ADMIN') {
        throw new Error('Unauthorized');
    }
    return session;
}

export async function getAdminDashboardStats() {
    await requireAdmin();

    const [
        totalUsers,
        totalSellers,
        totalProducts,
        totalOrders,
        revenueData
    ] = await Promise.all([
        prisma.user.count({ where: { role: 'CUSTOMER' } }),
        prisma.shop.count(),
        prisma.product.count(),
        prisma.order.count(),
        prisma.order.aggregate({
            _sum: {
                total: true
            },
            where: {
                status: {
                    in: ['PAID', 'SHIPPED', 'DELIVERED']
                }
            }
        })
    ]);

    const recentOrders = await prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
            user: {
                select: { name: true, image: true }
            },
            items: {
                include: {
                    product: {
                        include: {
                            shop: {
                                select: { name: true }
                            }
                        }
                    }
                }
            }
        }
    });

    const newSellers = await prisma.shop.findMany({
        take: 4,
        orderBy: { createdAt: 'desc' },
        include: {
            owner: {
                select: { name: true }
            }
        }
    });

    return {
        stats: {
            totalUsers,
            totalSellers,
            totalProducts,
            totalOrders,
            totalRevenue: revenueData._sum.total || 0,
        },
        recentOrders,
        newSellers,
    };
}

// User Management
export async function getUsers() {
    await requireAdmin();
    return await prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            shop: { select: { id: true, name: true } },
            orders: { select: { id: true } },
        }
    });
}

export async function updateUserRole(userId: string, role: 'CUSTOMER' | 'SELLER' | 'ADMIN') {
    await requireAdmin();
    return await prisma.user.update({
        where: { id: userId },
        data: { role },
    });
}

export async function deleteUser(userId: string) {
    await requireAdmin();
    // Safety check: Cannot delete self
    const session = await getServerSession(authOptions);
    if (session?.user?.id === userId) {
        throw new Error('You cannot delete yourself');
    }

    return await prisma.user.delete({
        where: { id: userId },
    });
}

// Seller / Shop Management
export async function getSellers() {
    await requireAdmin();
    return await prisma.shop.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            owner: { select: { name: true, email: true } },
            products: {
                select: {
                    id: true,
                    orderItems: { select: { price: true, quantity: true } }
                }
            },
        }
    });
}

export async function deleteShop(shopId: string) {
    await requireAdmin();
    // Revert user role to CUSTOMER if they were a seller?
    const shop = await prisma.shop.findUnique({
        where: { id: shopId },
        select: { ownerId: true }
    });

    if (shop) {
        await prisma.user.update({
            where: { id: shop.ownerId },
            data: { role: 'CUSTOMER' }
        });
    }

    return await prisma.shop.delete({
        where: { id: shopId }
    });
}

// Product Management
export async function getAdminProducts() {
    await requireAdmin();
    return await prisma.product.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            shop: { select: { name: true, image: true } },
            category: { select: { name: true } },
            orderItems: { select: { quantity: true, price: true } }
        }
    });
}

export async function deleteProduct(productId: string) {
    await requireAdmin();
    return await prisma.product.delete({
        where: { id: productId }
    });
}

// Category Management
export async function getCategories() {
    await requireAdmin();
    return await prisma.category.findMany({
        include: {
            _count: {
                select: { products: true }
            }
        },
        orderBy: { name: 'asc' }
    });
}

export async function createCategory(name: string, slug: string) {
    await requireAdmin();
    return await prisma.category.create({
        data: { name, slug }
    });
}

export async function deleteCategory(id: string) {
    await requireAdmin();
    return await prisma.category.delete({
        where: { id }
    });
}

// Order Management
export async function getAdminOrders() {
    await requireAdmin();
    return await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            user: { select: { name: true, email: true, image: true } },
            items: {
                include: {
                    product: {
                        select: { name: true, images: true, shop: { select: { name: true } } }
                    }
                }
            }
        }
    });
}

export async function updateOrderStatus(orderId: string, status: 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED') {
    await requireAdmin();
    return await prisma.order.update({
        where: { id: orderId },
        data: { status }
    });
}

// Stats & Analytics
export async function getDetailedStats() {
    await requireAdmin();

    // Revenue by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const orders = await prisma.order.findMany({
        where: {
            createdAt: { gte: sixMonthsAgo },
            status: { in: ['PAID', 'SHIPPED', 'DELIVERED'] }
        },
        select: {
            total: true,
            createdAt: true
        }
    });

    // Group by month
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const revenueByMonth = orders.reduce((acc: any, order) => {
        const month = months[order.createdAt.getMonth()];
        acc[month] = (acc[month] || 0) + order.total;
        return acc;
    }, {});

    // Top categories
    const categories = await prisma.category.findMany({
        include: {
            _count: { select: { products: true } }
        }
    });

    return {
        revenueByMonth,
        topCategories: categories.map(c => ({ name: c.name, count: c._count.products })),
        totalOrders: await prisma.order.count(),
    };
}
