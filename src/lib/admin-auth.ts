import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { generateAdminToken, verifyAdminToken, AdminSession } from './admin-token';

// Hard-coded admin credentials (MVP approach)
const ADMIN_CREDENTIALS = {
  email: 'admin@wonre.com',
  password: 'Wonre2025@admin', // In production, this would be hashed in the database
  name: 'Admin',
  role: 'admin',
};

const COOKIE_NAME = 'wonre_admin_session';

export { generateAdminToken, verifyAdminToken, type AdminSession };

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

/**
 * Verify a password against a hash
 */
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

/**
 * Verify admin credentials (hard-coded for MVP)
 */
export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  if (email !== ADMIN_CREDENTIALS.email) {
    return false;
  }
  
  // For MVP, direct comparison. In production, use verifyPassword with hashed password from DB
  return password === ADMIN_CREDENTIALS.password;
}

/**
 * Set admin session cookie
 */
export async function setAdminCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

/**
 * Clear admin session cookie
 */
export async function clearAdminCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

/**
 * Get admin session from cookies
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) {
      return null;
    }

    return await verifyAdminToken(token);
  } catch (error) {
    console.error('Failed to get admin session:', error);
    return null;
  }
}

/**
 * Check if user is authenticated as admin
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const session = await getAdminSession();
  return session !== null && session.role === 'admin';
}

/**
 * Get admin user data
 */
export function getAdminUser() {
  return {
    email: ADMIN_CREDENTIALS.email,
    name: ADMIN_CREDENTIALS.name,
    role: ADMIN_CREDENTIALS.role,
  };
}
