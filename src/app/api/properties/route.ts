import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Property from '@/models/Property';
import { createPropertySchema, propertyQuerySchema } from '@/lib/validations/property';
import { revalidateTag } from 'next/cache';

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// GET /api/properties - Get all properties with filters and pagination
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const queryParams = Object.fromEntries(searchParams.entries());

    // Validate query parameters
    const validation = propertyQuerySchema.safeParse(queryParams);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: validation.error.message },
        { status: 400 }
      );
    }

    const {
      page,
      limit,
      type,
      status,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      location,
      q,
      sort,
      featured,
    } = validation.data;

    // Build filter query
    const filter: Record<string, any> = { isPublished: true };

    if (type) filter.type = type;
    if (status) filter.status = status;
    if (featured !== undefined) filter.featured = featured;
    if (bedrooms) filter.bedrooms = { $gte: bedrooms };
    if (bathrooms) filter.bathrooms = { $gte: bathrooms };
    if (location) filter.location = { $regex: location, $options: 'i' };

    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = minPrice;
      if (maxPrice) filter.price.$lte = maxPrice;
    }

    // Text search
    if (q) {
      filter.$text = { $search: q };
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Parse sort parameter
    const sortField = sort.startsWith('-') ? sort.substring(1) : sort;
    const sortOrder = sort.startsWith('-') ? -1 : 1;
    const sortQuery: { [key: string]: 1 | -1 } = { [sortField]: sortOrder };

    // Execute query
    const [properties, total] = await Promise.all([
      Property.find(filter)
        .sort(sortQuery)
        .skip(skip)
        .limit(limit)
        .lean(),
      Property.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      properties,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });

  } catch (error) {
    console.error('Error fetching properties:', error);
    return NextResponse.json(
      { error: 'Failed to fetch properties' },
      { status: 500 }
    );
  }
}

// POST /api/properties - Create new property (Admin only)
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    // Validate request body
    const validation = createPropertySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.message },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Generate slug if not provided
    if (!data.slug) {
      data.slug = generateSlug(data.title);
      
      // Ensure slug is unique
      let slugExists = await Property.findOne({ slug: data.slug });
      let counter = 1;
      while (slugExists) {
        data.slug = `${generateSlug(data.title)}-${counter}`;
        slugExists = await Property.findOne({ slug: data.slug });
        counter++;
      }
    }

    // Create property
    const property = await Property.create(data);

    // Revalidate cache tags
    revalidateTag('properties',"");
    if (property.featured) {
      revalidateTag('featured',"");
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Property created successfully', 
        property 
      },
      { status: 201 }
    );

  } catch (error: unknown) {
    console.error('Error creating property:', error);
    
    // Handle duplicate slug error
    if ((error as any).code === 11000) {
      return NextResponse.json(
        { error: 'A property with this slug already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create property' },
      { status: 500 }
    );
  }
}
