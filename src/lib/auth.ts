import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from './jwt';
import { JWTPayload } from '@/types/auth';

/**
 * Hash a password using bcryptjs
 * @param password - Plain text password
 * @returns Hashed password
 */
export async function hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
}

/**
 * Compare a plain text password with a hashed password
 * @param password - Plain text password
 * @param hashedPassword - Hashed password from database
 * @returns True if passwords match
 */
export async function comparePassword(
    password: string,
    hashedPassword: string
): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

/**
 * Set authentication cookie with JWT token
 * @param token - JWT token to store
 * @returns NextResponse with cookie set
 */
export function setAuthCookie(token: string): NextResponse {
    const response = NextResponse.json({ success: true });

    response.cookies.set('auth-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });

    return response;
}

/**
 * Clear authentication cookie
 * @returns NextResponse with cookie cleared
 */
export function clearAuthCookie(): NextResponse {
    const response = NextResponse.json({ success: true, message: 'Logged out successfully' });

    response.cookies.set('auth-token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0,
        path: '/',
    });

    return response;
}

/**
 * Get user from request cookies
 * @returns User payload from JWT or null
 */
export async function getUserFromCookies(): Promise<JWTPayload | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token')?.value;

    if (!token) {
        return null;
    }

    return verifyToken(token);
}
