import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "SELLER") {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { name, description, price, stock, images } = await req.json();

        const shop = await prisma.shop.findUnique({
            where: { ownerId: session.user.id },
        });

        if (!shop) {
            return new NextResponse("Shop not found", { status: 404 });
        }

        const product = await prisma.product.create({
            data: {
                name,
                description,
                price,
                stock,
                images,
                shopId: shop.id,
            },
        });

        return NextResponse.json(product);
    } catch (error: any) {
        return new NextResponse(error.message, { status: 500 });
    }
}

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "SELLER") {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const shop = await prisma.shop.findUnique({
            where: { ownerId: session.user.id },
            include: { products: true }
        });

        if (!shop) {
            return new NextResponse("Shop not found", { status: 404 });
        }

        return NextResponse.json(shop.products);
    } catch (error: any) {
        return new NextResponse(error.message, { status: 500 });
    }
}
