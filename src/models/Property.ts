import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProperty extends Document {
  title: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  location: string;
  type: 'House' | 'Apartment' | 'Condo' | 'Villa' | 'Penthouse' | 'Townhouse' | 'Land' | 'Commercial';
  status: 'For Sale' | 'For Rent' | 'Sold';
  bedrooms: number;
  bathrooms: number;
  area: number; // in sqft
  images: string[];
  amenities: string[]; // e.g., 'Pool', 'Garden', 'Garage'
  isPublished: boolean;
  featured: boolean;
  featuredOrder: number;
  seo: {
    metaTitle?: string;
    metaDescription?: string;
  };
  agent: {
    name: string;
    email: string;
    phone: string;
    image?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema = new Schema<IProperty>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, index: true },
    currency: { type: String, default: 'USD' },
    location: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: ['House', 'Apartment', 'Condo', 'Villa', 'Penthouse', 'Townhouse', 'Land', 'Commercial'],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['For Sale', 'For Rent', 'Sold'],
      required: true,
      index: true,
    },
    bedrooms: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    area: { type: Number, required: true },
    images: [{ type: String, required: true }],
    amenities: [{ type: String, index: true }],
    isPublished: { type: Boolean, default: true, index: true },
    featured: { type: Boolean, default: false, index: true },
    featuredOrder: { type: Number, default: 0 },
    seo: {
      metaTitle: { type: String },
      metaDescription: { type: String },
    },
    agent: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      image: { type: String },
    },
  },
  { timestamps: true }
);

// Add text index for search
PropertySchema.index({ title: 'text', description: 'text', location: 'text' });

const Property: Model<IProperty> =
  mongoose.models.Property || mongoose.model<IProperty>('Property', PropertySchema);

export default Property;
