import { z } from 'zod';

// Property Type and Status Enums
export const PropertyType = z.enum([
  'House',
  'Apartment',
  'Condo',
  'Villa',
  'Penthouse',
  'Townhouse',
  'Land',
  'Commercial',
]);

export const PropertyStatus = z.enum(['For Sale', 'For Rent', 'Sold']);

// Create Property Schema
export const createPropertySchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(200),
  slug: z.string().optional(), // Auto-generated if not provided
  description: z.string().min(20, 'Description must be at least 20 characters'),
  price: z.number().positive('Price must be a positive number'),
  currency: z.string().default('USD'),
  location: z.string().min(3, 'Location is required'),
  type: PropertyType,
  status: PropertyStatus,
  bedrooms: z.number().int().min(0),
  bathrooms: z.number().int().min(0),
  area: z.number().positive('Area must be a positive number'),
  images: z.array(z.string().url('Each image must be a valid URL')).min(1, 'At least one image is required'),
  amenities: z.array(z.string()).default([]),
  isPublished: z.boolean().default(true),
  featured: z.boolean().default(false),
  featuredOrder: z.number().int().default(0),
  seo: z.object({
    metaTitle: z.string().max(60).optional(),
    metaDescription: z.string().max(160).optional(),
  }).optional(),
  agent: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(10),
    image: z.string().url().optional(),
  }),
});

// Update Property Schema (all fields optional except those that should remain required)
export const updatePropertySchema = createPropertySchema.partial().extend({
  _id: z.string().optional(),
});

// Property Query Schema (for GET requests)
export const propertyQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(12),
  type: PropertyType.optional(),
  status: PropertyStatus.optional(),
  minPrice: z.coerce.number().positive().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  bedrooms: z.coerce.number().int().min(0).optional(),
  bathrooms: z.coerce.number().int().min(0).optional(),
  location: z.string().optional(),
  q: z.string().optional(), // Search query
  sort: z.enum(['price', '-price', 'createdAt', '-createdAt', 'area', '-area']).default('-createdAt'),
  featured: z.coerce.boolean().optional(),
});

// Reorder Featured Properties Schema
export const reorderFeaturedSchema = z.object({
  propertyIds: z.array(z.string()).max(8, 'Maximum 8 featured properties allowed'),
});

// Type exports
export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;
export type PropertyQueryInput = z.infer<typeof propertyQuerySchema>;
export type ReorderFeaturedInput = z.infer<typeof reorderFeaturedSchema>;
