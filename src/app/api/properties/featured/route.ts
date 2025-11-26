import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Property from '@/models/Property';

// GET /api/properties/featured - Get featured properties
export async function GET() {
  try {
    await connectDB();

    const properties = await Property.find({
      featured: true,
      isPublished: true,
    })
      .sort({ featuredOrder: 1, createdAt: -1 })
      .limit(8)
      .lean();

    return NextResponse.json({
      properties,
      count: properties.length,
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });

  } catch (error) {
    console.error('Error fetching featured properties:', error);
    return NextResponse.json(
      { error: 'Failed to fetch featured properties' },
      { status: 500 }
    );
  }
}
