import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "SELLER") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const shop = await prisma.shop.findUnique({
            where: { ownerId: session.user.id },
            include: {
                products: true,
            },
        });

        if (!shop) {
            return NextResponse.json({ error: "Shop not found" }, { status: 404 });
        }

        const orders = await prisma.order.findMany({
            where: {
                items: {
                    some: {
                        product: {
                            shopId: shop.id,
                        },
                    },
                },
            },
            include: {
                items: {
                    where: {
                        product: {
                            shopId: shop.id,
                        },
                    },
                },
            },
        });

        const totalSales = orders.reduce((sum: number, order: any) => {
            const shopItemsTotal = order.items.reduce((itemSum: number, item: any) => itemSum + (item.price * item.quantity), 0);
            return sum + shopItemsTotal;
        }, 0);

        const productsCount = shop.products.length;

        const stats = [
            { label: 'Ventes Totales', value: `${totalSales.toLocaleString()} F`, icon: 'DollarSign', trend: 'Nouveau', isUp: true },
            { label: 'Commandes', value: orders.length.toString(), icon: 'ShoppingBag', trend: orders.length > 0 ? '+1' : '0', isUp: true },
            { label: 'Produits Actifs', value: productsCount.toString(), icon: 'Box', trend: 'stable', isUp: true },
            { label: 'Score Boutique', value: '5/5', icon: 'TrendingUp', trend: 'Nouveau', isUp: true },
        ];

        const recentOrders = orders.map((order: any) => ({
            id: order.id,
            total: order.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0),
            status: order.status,
            createdAt: order.createdAt,
        })).slice(0, 5);

        const lowStockProducts = shop.products.filter((p: any) => p.stock <= 5);

        return NextResponse.json({
            shopName: shop.name,
            stats,
            recentOrders,
            products: shop.products.slice(0, 5),
            lowStockProducts,
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
