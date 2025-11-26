import { SignJWT, jwtVerify } from 'jose';

// JWT secret from environment variable
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'wonre-admin-secret-key-change-in-production'
);

const TOKEN_EXPIRY = '7d'; // 7 days

export interface AdminSession {
  email: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
}

/**
 * Generate a JWT token for admin session
 */
export async function generateAdminToken(email: string, name: string): Promise<string> {
  const token = await new SignJWT({ email, name, role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(TOKEN_EXPIRY)
    .sign(JWT_SECRET);

  return token;
}

/**
 * Verify and decode a JWT token
 */
export async function verifyAdminToken(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as AdminSession;
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
}
