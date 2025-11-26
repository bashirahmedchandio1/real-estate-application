import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminCredentials, generateAdminToken, setAdminCookie, getAdminUser } from '@/lib/admin-auth';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: validation.error.message 
        },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    // Verify credentials
    const isValid = await verifyAdminCredentials(email, password);
    
    if (!isValid) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Invalid email or password' 
        },
        { status: 401 }
      );
    }

    // Get admin user data
    const adminUser = getAdminUser();

    // Generate JWT token
    const token = await generateAdminToken(adminUser.email, adminUser.name);

    // Set HTTP-only cookie
    await setAdminCookie(token);

    return NextResponse.json({
      success: true,
      message: 'Login successful',
      user: {
        email: adminUser.email,
        name: adminUser.name,
        role: adminUser.role,
      },
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'An error occurred during login' 
      },
      { status: 500 }
    );
  }
}
