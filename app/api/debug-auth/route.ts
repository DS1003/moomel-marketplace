import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function GET() {
    try {
        const adminEmail = 'admin@moomel.sn';
        const user = await prisma.user.findUnique({
            where: { email: adminEmail }
        });

        if (!user) {
            return NextResponse.json({ error: "Admin account not found in DB." }, { status: 404 });
        }

        const testPassword = 'Admin@Moomel2026';
        const isMatched = await bcrypt.compare(testPassword, user.password || '');

        return NextResponse.json({
            message: "Admin account found.",
            email: user.email,
            role: user.role,
            passwordCheck: isMatched ? "Correct" : "Mismatch",
            hashStart: user.password?.substring(0, 10),
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
