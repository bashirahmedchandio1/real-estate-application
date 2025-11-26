import Image from "next/image";
import Link from 'next/link';
import { MapPin, Bed, Bath, Square } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PropertyCardProps {
  property: {
    _id: string;
    title: string;
    price: number;
    location: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    images: string[];
    status: string;
    type: string;
    amenities: string[];
  };
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property._id}`}>
      <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full border-border/50">
        <div className="relative h-64 overflow-hidden">
          <Image
            src={property.images[0] || '/placeholder-property.jpg'}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge 
              variant={property.status === 'For Sale' ? 'default' : 'secondary'}
              className="font-medium"
            >
              {property.status}
            </Badge>
            <Badge variant="outline" className="bg-white/90 backdrop-blur-sm font-medium">
              {property.type}
            </Badge>
          </div>
          <div className="absolute bottom-3 left-3">
             <div className="bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-lg font-bold">
                ${property.price.toLocaleString()}
                {property.status === 'For Rent' && <span className="text-sm font-normal">/mo</span>}
             </div>
          </div>
        </div>
        <CardContent className="p-5">
          <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {property.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 flex items-center">
            <MapPin className="w-4 h-4 mr-1 text-primary" />
            {property.location}
          </p>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground border-t pt-4">
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              <span className="font-medium text-foreground">{property.bedrooms}</span> Beds
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span className="font-medium text-foreground">{property.bathrooms}</span> Baths
            </div>
            <div className="flex items-center gap-1">
              <Square className="w-4 h-4" />
              <span className="font-medium text-foreground">{property.area}</span> sqft
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {property.amenities.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md"
              >
                {tag}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-xs text-muted-foreground px-2 py-1">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
