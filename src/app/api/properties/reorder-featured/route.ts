import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Property from '@/models/Property';
import { reorderFeaturedSchema } from '@/lib/validations/property';
import { revalidateTag } from 'next/cache';

// PATCH /api/properties/reorder-featured - Reorder featured properties (Admin only)
export async function PATCH(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    // Validate request body
    const validation = reorderFeaturedSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { propertyIds } = validation.data;

    // Update featuredOrder for each property
    const updatePromises = propertyIds.map((id, index) =>
      Property.findByIdAndUpdate(
        id,
        { featuredOrder: index, featured: true },
        { new: true }
      )
    );

    await Promise.all(updatePromises);

    // Revalidate featured cache
    revalidateTag('featured', 'properties');

    return NextResponse.json({
      success: true,
      message: 'Featured properties reordered successfully',
    });

  } catch (error) {
    console.error('Error reordering featured properties:', error);
    return NextResponse.json(
      { error: 'Failed to reorder featured properties' },
      { status: 500 }
    );
  }
}
