// app/api/items/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient(); // <--- Must be initialized once

export async function GET() {
    try {
        const items = await prisma.userItem.findMany(); // Make sure 'UserItem' matches your model name
        return NextResponse.json(items, { status: 200 });
    } catch (error) {
        console.error("Database fetch failed:", error); // Check the terminal for this error!
        // Crucial for debugging: Send a 500 status to the client
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}