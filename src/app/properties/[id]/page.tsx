'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { MapPin, Bed, Bath, Square, Heart, Share2, ChevronLeft, ChevronRight, Calendar, Home as HomeIcon, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

// Mock property data (will be replaced with API call)
const propertyData = {
    id: 1,
    title: 'Modern Villa with Pool',
    price: 850000,
    location: 'Beverly Hills, CA',
    address: '123 Luxury Lane, Beverly Hills, CA 90210',
    beds: 4,
    baths: 3,
    area: 3200,
    status: 'For Sale',
    type: 'Villa',
    yearBuilt: 2020,
    description: 'Experience luxury living in this stunning modern villa featuring contemporary design, high-end finishes, and breathtaking views. This property offers the perfect blend of comfort and sophistication with spacious living areas, a gourmet kitchen, and a beautiful outdoor space complete with a swimming pool.',
    features: [
        'Swimming Pool',
        'Modern Kitchen',
        'Hardwood Floors',
        'Central Air Conditioning',
        'Walk-in Closets',
        'Smart Home System',
        'Security System',
        'Garage Parking (2 cars)',
        'Garden',
        'Fireplace'
    ],
    images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop'
    ],
    agent: {
        name: 'John Smith',
        phone: '+1 (555) 123-4567',
        email: 'john.smith@wonre.com'
    }
};

export default function PropertyDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { user, loading } = useAuth();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showAuthModal, setShowAuthModal] = useState(false);

    const property = propertyData; // In real app: fetch based on params.id

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
    };

    const handleWishlist = () => {
        if (!user) {
            setShowAuthModal(true);
            return;
        }
        // Add to wishlist logic
        alert('Added to wishlist!');
    };

    const handleContact = () => {
        if (!user) {
            setShowAuthModal(true);
            return;
        }
        // Contact agent logic
        alert('Contact form will open here');
    };

    const handleScheduleTour = () => {
        if (!user) {
            setShowAuthModal(true);
            return;
        }
        // Schedule tour logic
        alert('Tour scheduling will open here');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Back Button */}
            <div className="bg-white border-b">
                <div className="container mx-auto px-4 py-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.back()}
                        className="flex items-center gap-2"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Back to Properties
                    </Button>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Image Carousel */}
                        <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden mb-6">
                            <img
                                src={property.images[currentImageIndex]}
                                alt={property.title}
                                className="w-full h-full object-cover"
                            />

                            {/* Navigation Arrows */}
                            <button
                                onClick={prevImage}
                                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full transition-all"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={nextImage}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full transition-all"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>

                            {/* Image Counter */}
                            <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                                {currentImageIndex + 1} / {property.images.length}
                            </div>

                            {/* Status Badge */}
                            <div className="absolute top-4 left-4">
                                <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-medium">
                                    {property.status}
                                </span>
                            </div>
                        </div>

                        {/* Thumbnail Gallery */}
                        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                            {property.images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImageIndex(index)}
                                    className={`flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden border-2 transition-all ${index === currentImageIndex ? 'border-blue-600' : 'border-transparent'
                                        }`}
                                >
                                    <img
                                        src={image}
                                        alt={`View ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Property Details */}
                        <Card className="mb-6">
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                            {property.title}
                                        </h1>
                                        <p className="text-gray-600 flex items-center text-lg">
                                            <MapPin className="w-5 h-5 mr-2" />
                                            {property.address}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-bold text-blue-600">
                                            ${property.price.toLocaleString()}
                                            {property.status === 'For Rent' && <span className="text-lg text-gray-600">/mo</span>}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 py-6 border-y">
                                    <div className="text-center">
                                        <Bed className="w-6 h-6 mx-auto text-gray-600 mb-2" />
                                        <div className="text-2xl font-bold text-gray-900">{property.beds}</div>
                                        <div className="text-sm text-gray-600">Bedrooms</div>
                                    </div>
                                    <div className="text-center">
                                        <Bath className="w-6 h-6 mx-auto text-gray-600 mb-2" />
                                        <div className="text-2xl font-bold text-gray-900">{property.baths}</div>
                                        <div className="text-sm text-gray-600">Bathrooms</div>
                                    </div>
                                    <div className="text-center">
                                        <Square className="w-6 h-6 mx-auto text-gray-600 mb-2" />
                                        <div className="text-2xl font-bold text-gray-900">{property.area}</div>
                                        <div className="text-sm text-gray-600">Sq Ft</div>
                                    </div>
                                    <div className="text-center">
                                        <HomeIcon className="w-6 h-6 mx-auto text-gray-600 mb-2" />
                                        <div className="text-2xl font-bold text-gray-900">{property.yearBuilt}</div>
                                        <div className="text-sm text-gray-600">Year Built</div>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-3">Description</h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        {property.description}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Features */}
                        <Card>
                            <CardContent className="p-6">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Features & Amenities</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {property.features.map((feature, index) => (
                                        <div key={index} className="flex items-center gap-2">
                                            <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                                            <span className="text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        {/* Contact Card */}
                        <Card className="sticky top-4 mb-6">
                            <CardContent className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Agent</h3>

                                <div className="mb-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                            <span className="text-blue-600 font-bold text-lg">
                                                {property.agent.name.split(' ').map(n => n[0]).join('')}
                                            </span>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900">{property.agent.name}</div>
                                            <div className="text-sm text-gray-600">Real Estate Agent</div>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div className="text-gray-600">{property.agent.phone}</div>
                                        <div className="text-gray-600">{property.agent.email}</div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Button onClick={handleContact} className="w-full h-12">
                                        Contact Agent
                                    </Button>
                                    <Button onClick={handleScheduleTour} variant="outline" className="w-full h-12">
                                        <Calendar className="w-5 h-5 mr-2" />
                                        Schedule Tour
                                    </Button>
                                    <Button onClick={handleWishlist} variant="outline" className="w-full h-12">
                                        <Heart className="w-5 h-5 mr-2" />
                                        Save to Wishlist
                                    </Button>
                                    <Button variant="outline" className="w-full h-12">
                                        <Share2 className="w-5 h-5 mr-2" />
                                        Share
                                    </Button>
                                </div>

                                {!user && (
                                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                        <p className="text-sm text-blue-800">
                                            <Link href="/auth/login" className="font-semibold underline">
                                                Sign in
                                            </Link> to contact the agent or save this property
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Property Info */}
                        <Card>
                            <CardContent className="p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Property Information</h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Property Type</span>
                                        <span className="font-semibold text-gray-900">{property.type}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Status</span>
                                        <span className="font-semibold text-gray-900">{property.status}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Year Built</span>
                                        <span className="font-semibold text-gray-900">{property.yearBuilt}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Property ID</span>
                                        <span className="font-semibold text-gray-900">#{property.id}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Auth Modal */}
            {showAuthModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="max-w-md w-full">
                        <CardContent className="p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Authentication Required</h3>
                            <p className="text-gray-600 mb-6">
                                Please sign in to access this feature and interact with properties.
                            </p>
                            <div className="flex gap-3">
                                <Link href="/auth/login" className="flex-1">
                                    <Button className="w-full">Sign In</Button>
                                </Link>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowAuthModal(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
