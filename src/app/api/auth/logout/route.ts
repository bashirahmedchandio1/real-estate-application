import { NextRequest, NextResponse } from 'next/server';
import { clearAuthCookie } from '@/lib/auth';

export async function POST() {
    try {
        // Clear the auth cookie
        return clearAuthCookie();
    } catch (error: unknown) {
        console.error('Logout error:', error);
        return NextResponse.json(
            { success: false, message: 'Server error during logout' },
            { status: 500 }
        );
    }
}
