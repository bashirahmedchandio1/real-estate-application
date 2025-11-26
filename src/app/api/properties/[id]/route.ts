import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Property from '@/models/Property';
import { updatePropertySchema } from '@/lib/validations/property';
import { revalidateTag } from 'next/cache';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// GET /api/properties/[id] - Get single property
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    await connectDB();
    const { id } = await params;

    const property = await Property.findById(id).lean();

    if (!property) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      property,
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });

  } catch (error) {
    console.error('Error fetching property:', error);
    return NextResponse.json(
      { error: 'Failed to fetch property' },
      { status: 500 }
    );
  }
}

// PUT /api/properties/[id] - Update property (Admin only)
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();

    // Validate request body
    const validation = updatePropertySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.message },
        { status: 400 }
      );
    }

    const data = validation.data;

    // If title is being updated and slug is not provided, regenerate slug
    if (data.title && !data.slug) {
      const newSlug = data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      
      // Check if slug is unique (excluding current property)
      const slugExists = await Property.findOne({ 
        slug: newSlug, 
        _id: { $ne: id } 
      });
      
      if (!slugExists) {
        data.slug = newSlug;
      }
    }

    // Update property
    const property = await Property.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!property) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }

    // Revalidate cache tags
    revalidateTag('properties',"featured");
    revalidateTag(`property-${id}`,"");

    return NextResponse.json({
      success: true,
      message: 'Property updated successfully',
      property,
    });

  } catch (error: unknown) {
    console.error('Error updating property:', error);
    
    // Handle duplicate slug error
    if ((error as any).code === 11000) {
      return NextResponse.json(
        { error: 'A property with this slug already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update property' },
      { status: 500 }
    );
  }
}

// DELETE /api/properties/[id] - Delete property (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    await connectDB();
    const { id } = await params;

    const property = await Property.findByIdAndDelete(id);

    if (!property) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }

    // Revalidate cache tags
    revalidateTag('properties',"featured");
    revalidateTag(`property-${id}`,"");

    return NextResponse.json({
      success: true,
      message: 'Property deleted successfully',
    });

  } catch (error) {
    console.error('Error deleting property:', error);
    return NextResponse.json(
      { error: 'Failed to delete property' },
      { status: 500 }
    );
  }
}
