import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Bed, Bath, Square, Calendar, Phone, Mail, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PropertyGallery } from '@/components/properties/PropertyGallery';
import connectDB from '@/lib/db';
import Property from '@/models/Property';

// Force dynamic rendering since we are fetching data
export const dynamic = 'force-dynamic';

async function getProperty(id: string) {
  try {
    await connectDB();
    const property = await Property.findById(id);
    if (!property || !property.isPublished) return null;
    return JSON.parse(JSON.stringify(property)); // Serialize for client components if needed
  } catch (error) {
    console.error('Error fetching property:', error);
    return null;
  }
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Hero Section */}
      <PropertyGallery images={property.images} title={property.title} />
      
      <div className="relative">
        <div className="absolute top-6 left-6 z-10">
          <Link href="/properties">
            <Button variant="secondary" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Properties
            </Button>
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white -mt-[200px] relative z-20 pointer-events-none">
          <div className="container mx-auto pointer-events-auto">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div>
                <div className="flex gap-3 mb-4">
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-lg px-4 py-1">
                    {property.status}
                  </Badge>
                  <Badge variant="outline" className="text-white border-white text-lg px-4 py-1">
                    {property.type}
                  </Badge>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{property.title}</h1>
                <div className="flex items-center text-xl text-gray-200">
                  <MapPin className="w-6 h-6 mr-2" />
                  {property.location}
                </div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold mb-2">
                  ${property.price.toLocaleString()}
                  {property.status === 'For Rent' && <span className="text-2xl font-normal">/mo</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key Features Grid */}
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                    <Bed className="w-8 h-8 text-primary mb-2" />
                    <span className="text-2xl font-bold">{property.bedrooms}</span>
                    <span className="text-muted-foreground">Bedrooms</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                    <Bath className="w-8 h-8 text-primary mb-2" />
                    <span className="text-2xl font-bold">{property.bathrooms}</span>
                    <span className="text-muted-foreground">Bathrooms</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                    <Square className="w-8 h-8 text-primary mb-2" />
                    <span className="text-2xl font-bold">{property.area}</span>
                    <span className="text-muted-foreground">Sq Ft</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                    <Calendar className="w-8 h-8 text-primary mb-2" />
                    <span className="text-2xl font-bold">2024</span>
                    <span className="text-muted-foreground">Year Built</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {property.description}
                </p>
              </CardContent>
            </Card>

            {/* Amenities/Tags */}
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6">Amenities & Features</h2>
                <div className="flex flex-wrap gap-3">
                  {property.features.map((feature: string, index: number) => (
                    <Badge key={index} variant="secondary" className="px-4 py-2 text-base">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Agent Card */}
            <Card className="border-none shadow-lg sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6">Contact Agent</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden relative">
                    {property.agent.image ? (
                      <Image
                        src={property.agent.image}
                        alt={property.agent.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary text-white text-xl font-bold">
                        {property.agent.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{property.agent.name}</h4>
                    <p className="text-muted-foreground">Real Estate Agent</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button className="w-full h-12 text-lg gap-2">
                    <Phone className="w-5 h-5" />
                    {property.agent.phone}
                  </Button>
                  <Button variant="outline" className="w-full h-12 text-lg gap-2">
                    <Mail className="w-5 h-5" />
                    Email Agent
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
