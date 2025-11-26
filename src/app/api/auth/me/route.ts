import { NextRequest, NextResponse } from 'next/server';
import { getUserFromCookies } from '@/lib/auth';

export async function GET() {
    try {
        // Get user from JWT cookie
        const user = await getUserFromCookies();

        if (!user) {
            return NextResponse.json(
                { success: false, user: null },
                { status: 200 }
            );
        }

        // Return user data
        return NextResponse.json(
            {
                success: true,
                user: {
                    id: user.userId,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            },
            { status: 200 }
        );
    } catch (error: unknown) {
        console.error('Get user error:', error);
        return NextResponse.json(
            { success: false, user: null },
            { status: 200 }
        );
    }
}
