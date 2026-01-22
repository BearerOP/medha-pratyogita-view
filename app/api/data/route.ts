import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getSakshamBitiyaData } from "@/lib/db";

export async function GET() {
    try {
        // Check authentication
        const session = await auth();

        if (!session?.user?.email) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        // Verify email is allowed
        const allowedEmails = JSON.parse(process.env.ALLOWED_EMAILS || "[]");
        if (!allowedEmails.includes(session.user.email)) {
            return NextResponse.json(
                { error: "Forbidden: Email not authorized" },
                { status: 403 }
            );
        }

        // Fetch data from database
        const data = await getSakshamBitiyaData();

        return NextResponse.json({
            success: true,
            data,
            count: data.length,
        });
    } catch (error) {
        console.error("Error in /api/data:", error);
        return NextResponse.json(
            { error: "Failed to fetch data" },
            { status: 500 }
        );
    }
}
