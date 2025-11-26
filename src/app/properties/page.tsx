'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';


const PROPERTY_TAGS = [
  'pool', 'beachfront', 'modern', 'renovated', 'garden', 'garage', 'city view', 'mountain view'
];

const CATEGORIES = ['House', 'Apartment', 'Condo', 'Villa', 'Land', 'Commercial'];

interface Property {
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
}

async function fetchProperties(params: URLSearchParams) {
  const res = await fetch(`/api/properties?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch properties');
  return res.json();
}

export default function PropertiesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // State initialized from URL params
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [debouncedSearch] = useDebounce(search, 500);
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState([
    parseInt(searchParams.get('minPrice') || '0'),
    parseInt(searchParams.get('maxPrice') || '5000000')
  ]);
  const [selectedTags, setSelectedTags] = useState<string[]>(
    searchParams.get('tags')?.split(',').filter(Boolean) || []
  );
  const [page, setPage] = useState(parseInt(searchParams.get('page') || '1'));

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('q', debouncedSearch);
    if (category && category !== 'All') params.set('category', category);
    if (priceRange[0] > 0) params.set('minPrice', priceRange[0].toString());
    if (priceRange[1] < 5000000) params.set('maxPrice', priceRange[1].toString());
    if (selectedTags.length > 0) params.set('tags', selectedTags.join(','));
    if (page > 1) params.set('page', page.toString());

    router.push(`/properties?${params.toString()}`, { scroll: false });
  }, [debouncedSearch, category, priceRange, selectedTags, page, router]);

  // Query
  const { data, isLoading, isError } = useQuery({
    queryKey: ['properties', debouncedSearch, category, priceRange, selectedTags, page],
    queryFn: () => {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set('q', debouncedSearch);
      if (category && category !== 'All') params.set('category', category);
      params.set('minPrice', priceRange[0].toString());
      params.set('maxPrice', priceRange[1].toString());
      if (selectedTags.length > 0) params.set('tags', selectedTags.join(','));
      params.set('page', page.toString());
      return fetchProperties(params);
    },
  });

 

 
  
  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
    setPage(1); // Reset to page 1 on filter change
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleCategoryChange = (val: string) => {
    setCategory(val);
    setPage(1);
  };

  const handlePriceChange = (val: number[]) => {
    setPriceRange(val);
    setPage(1); // Usually wait for drag end, but this is fine for now
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Browse Properties</h1>
          <p className="text-xl opacity-90">Find your perfect home from our extensive collection</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <Card className="mb-8 border-border/50 shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by location, title, or description..."
                  value={search}
                  onChange={handleSearchChange}
                  className="pl-10 h-12"
                />
              </div>

              {/* Category */}
              <div className="w-full md:w-48">
                <Select value={category} onValueChange={handleCategoryChange}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Categories</SelectItem>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Price Range */}
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-medium">
                  <span>Price Range</span>
                  <span className="text-primary">
                    ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
                  </span>
                </div>
                <Slider
                  value={priceRange}
                  min={0}
                  max={5000000}
                  step={50000}
                  onValueChange={handlePriceChange}
                  className="py-4"
                />
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <span className="text-sm font-medium block mb-2">Popular Features</span>
                <div className="flex flex-wrap gap-2">
                  {PROPERTY_TAGS.map(tag => (
                    <Badge
                      key={tag}
                      variant={selectedTags.includes(tag) ? "default" : "outline"}
                      className="cursor-pointer hover:bg-primary/90 transition-colors px-3 py-1"
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                      {selectedTags.includes(tag) && <X className="w-3 h-3 ml-1" />}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-muted-foreground">
            {isLoading ? (
              <Skeleton className="h-6 w-32" />
            ) : (
              <>Showing <span className="font-semibold text-foreground">{data?.metadata?.total || 0}</span> properties</>
            )}
          </p>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="h-[400px]">
                <Skeleton className="h-48 w-full rounded-t-xl" />
                <CardContent className="p-4 space-y-4">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <div className="flex gap-2 pt-4">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-red-500 mb-2">Error loading properties</h3>
            <p className="text-muted-foreground">Please try again later</p>
          </div>
        ) : data?.properties?.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-muted-foreground mb-4">
              <Search className="w-16 h-16 mx-auto opacity-20" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No properties found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.properties.map((property: Property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!isLoading && data?.metadata?.totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2">
            <Button
              variant="outline"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <div className="flex items-center px-4 font-medium">
              Page {page} of {data.metadata.totalPages}
            </div>
            <Button
              variant="outline"
              onClick={() => setPage(p => Math.min(data.metadata.totalPages, p + 1))}
              disabled={page === data.metadata.totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
