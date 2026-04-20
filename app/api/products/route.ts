import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const categoryId = searchParams.get("categoryId");
        const search = searchParams.get("search");

        const products = await prisma.product.findMany({
            where: {
                ...(categoryId ? { categoryId } : {}),
                ...(search ? {
                    OR: [
                        { name: { contains: search, mode: "insensitive" } },
                        { description: { contains: search, mode: "insensitive" } },
                    ]
                } : {}),
            },
            include: {
                shop: {
                    select: {
                        name: true,
                    }
                },
                category: true,
            },
            orderBy: {
                createdAt: "desc",
            }
        });

        return NextResponse.json(products);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
