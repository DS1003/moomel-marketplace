import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { email, password, name, role } = await req.json();

        if (!email || !password) {
            return new NextResponse("Missing email or password", { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return new NextResponse("User already exists", { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                role: role || "CUSTOMER",
            },
        });

        if (user.role === "SELLER") {
            await prisma.shop.create({
                data: {
                    name: `${user.name}'s Shop`,
                    ownerId: user.id,
                },
            });
        }

        return NextResponse.json(user);
    } catch (error: any) {
        return new NextResponse(error.message, { status: 500 });
    }
}
