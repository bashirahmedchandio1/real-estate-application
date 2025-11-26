export interface AdminSession {
  email: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
}

export interface AdminLoginRequest {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  success: boolean;
  message?: string;
  user?: {
    email: string;
    name: string;
    role: string;
  };
}

export interface PropertyFormData {
  title: string;
  slug?: string;
  description: string;
  price: number;
  currency: string;
  location: string;
  type: 'House' | 'Apartment' | 'Condo' | 'Villa' | 'Penthouse' | 'Townhouse' | 'Land' | 'Commercial';
  status: 'For Sale' | 'For Rent' | 'Sold';
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  amenities: string[];
  isPublished: boolean;
  featured: boolean;
  featuredOrder: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  agent: {
    name: string;
    email: string;
    phone: string;
    image?: string;
  };
}

export interface PropertyStats {
  total: number;
  forSale: number;
  forRent: number;
  sold: number;
  featured: number;
}
