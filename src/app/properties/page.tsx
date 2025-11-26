'use client';

import { useState } from 'react';
import { Search, MapPin, Bed, Bath, Square, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

// Mock properties data (will be replaced with API call)
const allProperties = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
        title: 'Modern Villa with Pool',
        price: 850000,
        location: 'Beverly Hills, CA',
        beds: 4,
        baths: 3,
        area: 3200,
        status: 'For Sale',
        type: 'Villa'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
        title: 'Luxury Penthouse',
        price: 1200000,
        location: 'Manhattan, NY',
        beds: 3,
        baths: 2,
        area: 2500,
        status: 'For Sale',
        type: 'Apartment'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
        title: 'Cozy Family Home',
        price: 3500,
        location: 'Austin, TX',
        beds: 3,
        baths: 2,
        area: 1800,
        status: 'For Rent',
        type: 'House'
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=400&fit=crop',
        title: 'Downtown Apartment',
        price: 2800,
        location: 'Chicago, IL',
        beds: 2,
        baths: 1,
        area: 1200,
        status: 'For Rent',
        type: 'Apartment'
    },
    {
        id: 5,
        image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=400&fit=crop',
        title: 'Suburban Paradise',
        price: 650000,
        location: 'Seattle, WA',
        beds: 4,
        baths: 3,
        area: 2800,
        status: 'For Sale',
        type: 'House'
    },
    {
        id: 6,
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop',
        title: 'Beachfront Condo',
        price: 4200,
        location: 'Miami, FL',
        beds: 2,
        baths: 2,
        area: 1500,
        status: 'For Rent',
        type: 'Apartment'
    },
    {
        id: 7,
        image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop',
        title: 'Mountain Retreat',
        price: 950000,
        location: 'Denver, CO',
        beds: 5,
        baths: 4,
        area: 3800,
        status: 'For Sale',
        type: 'Villa'
    },
    {
        id: 8,
        image: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=600&h=400&fit=crop',
        title: 'City Loft',
        price: 2200,
        location: 'Portland, OR',
        beds: 1,
        baths: 1,
        area: 900,
        status: 'For Rent',
        type: 'Apartment'
    }
];

export default function PropertiesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'sale' | 'rent'>('all');

    const filteredProperties = allProperties.filter(property => {
        const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.location.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' ||
            (statusFilter === 'sale' && property.status === 'For Sale') ||
            (statusFilter === 'rent' && property.status === 'For Rent');
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Browse Properties</h1>
                    <p className="text-xl text-blue-100">Find your perfect home from our extensive collection</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* Search and Filters */}
                <Card className="mb-8">
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Search Bar */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                    placeholder="Search by location or property name..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 h-12"
                                />
                            </div>

                            {/* Status Filter */}
                            <div className="flex gap-2">
                                <Button
                                    variant={statusFilter === 'all' ? 'default' : 'outline'}
                                    onClick={() => setStatusFilter('all')}
                                >
                                    All
                                </Button>
                                <Button
                                    variant={statusFilter === 'sale' ? 'default' : 'outline'}
                                    onClick={() => setStatusFilter('sale')}
                                >
                                    For Sale
                                </Button>
                                <Button
                                    variant={statusFilter === 'rent' ? 'default' : 'outline'}
                                    onClick={() => setStatusFilter('rent')}
                                >
                                    For Rent
                                </Button>
                            </div>

                            {/* Filters Button */}
                            <Button variant="outline" className="h-12">
                                <SlidersHorizontal className="w-5 h-5 mr-2" />
                                Filters
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Results Count */}
                <div className="mb-6">
                    <p className="text-gray-600">
                        Showing <span className="font-semibold text-gray-900">{filteredProperties.length}</span> properties
                    </p>
                </div>

                {/* Properties Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProperties.map((property) => (
                        <Link href={`/properties/${property.id}`} key={property.id}>
                            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={property.image}
                                        alt={property.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                            {property.status}
                                        </span>
                                    </div>
                                    <button
                                        className="absolute top-3 right-3 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            // Will handle wishlist later
                                        }}
                                    >
                                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>
                                <CardContent className="p-4">
                                    <div className="mb-2">
                                        <span className="text-2xl font-bold text-blue-600">
                                            ${property.price.toLocaleString()}
                                            {property.status === 'For Rent' && <span className="text-sm text-gray-600">/mo</span>}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
                                        {property.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-3 flex items-center">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        {property.location}
                                    </p>
                                    <div className="flex items-center gap-4 text-sm text-gray-600 border-t pt-3">
                                        <div className="flex items-center">
                                            <Bed className="w-4 h-4 mr-1" />
                                            {property.beds}
                                        </div>
                                        <div className="flex items-center">
                                            <Bath className="w-4 h-4 mr-1" />
                                            {property.baths}
                                        </div>
                                        <div className="flex items-center">
                                            <Square className="w-4 h-4 mr-1" />
                                            {property.area} sqft
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>

                {/* No Results */}
                {filteredProperties.length === 0 && (
                    <div className="text-center py-16">
                        <div className="text-gray-400 mb-4">
                            <Search className="w-16 h-16 mx-auto" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
                        <p className="text-gray-600">Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    );
}
