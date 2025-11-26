"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { DashboardShell } from "@/components/admin/DashboardShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, X, Save, Loader2 } from "lucide-react";

interface Property {
  _id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  images: string[];
}

interface FeaturedProperty extends Property {
  featuredOrder: number;
}

export default function FeaturedPropertiesPage() {
  const [featuredProperties, setFeaturedProperties] = useState<
    FeaturedProperty[]
  >([]);
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [featuredRes, allRes] = await Promise.all([
        fetch("/api/properties/featured"),
        fetch("/api/properties?limit=100"),
      ]);

      const featuredData = await featuredRes.json();
      const allData = await allRes.json();

      setFeaturedProperties(featuredData.properties || []);
      setAllProperties(allData.properties || []);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    
    if (draggedIndex === null || draggedIndex === index) return;

    const newProperties = [...featuredProperties];
    const draggedItem = newProperties[draggedIndex];
    newProperties.splice(draggedIndex, 1);
    newProperties.splice(index, 0, draggedItem);

    setFeaturedProperties(newProperties);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const addToFeatured = async (propertyId: string) => {
    if (featuredProperties.length >= 8) {
      alert("Maximum 8 featured properties allowed");
      return;
    }

    const property = allProperties.find(p => p._id === propertyId);
    if (!property) return;

    try {
      const response = await fetch(`/api/properties/${propertyId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          featured: true,
          featuredOrder: featuredProperties.length,
        }),
      });

      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error("Error adding to featured:", error);
    }
  };

  const removeFromFeatured = async (propertyId: string) => {
    try {
      const response = await fetch(`/api/properties/${propertyId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          featured: false,
        }),
      });

      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error("Error removing from featured:", error);
    }
  };

  const saveOrder = async () => {
    setSaving(true);

    try {
      const propertyIds = featuredProperties.map(p => p._id);

      const response = await fetch("/api/properties/reorder-featured", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ propertyIds }),
      });

      if (response.ok) {
        alert("Featured properties order saved successfully!");
        await fetchData();
      } else {
        alert("Failed to save order");
      }
    } catch (error) {
      console.error("Error saving order:", error);
      alert("An error occurred while saving the order");
    } finally {
      setSaving(false);
    }
  };

  const nonFeaturedProperties = allProperties.filter(
    p => !featuredProperties.some(fp => fp._id === p._id)
  );

  if (loading) {
    return (
      <DashboardShell>
        <div className="text-center py-12 text-gray-400">Loading...</div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Featured Properties</h1>
            <p className="text-gray-400">Drag to reorder • Maximum 8 properties</p>
          </div>
          <Button
            onClick={saveOrder}
            disabled={saving}
            className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-gray-900 font-semibold"
          >
            {saving ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-5 w-5" />
                Save Order
              </>
            )}
          </Button>
        </div>

        {/* Featured Properties */}
        <Card className="bg-gray-800/50 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">
              Featured Properties ({featuredProperties.length}/8)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {featuredProperties.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                No featured properties. Add properties from the list below.
              </p>
            ) : (
              <div className="space-y-3">
                {featuredProperties.map((property, index) => (
                  <div
                    key={property._id}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragEnd={handleDragEnd}
                    className={`flex items-center gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700 cursor-move hover:border-yellow-500 transition-colors ${
                      draggedIndex === index ? "opacity-50" : ""
                    }`}
                  >
                    <GripVertical className="w-5 h-5 text-gray-500" />
                    <div className="flex items-center gap-4 flex-1">
                      <Image
                        src={property.images[0]}
                        alt={property.title}
                        width={80}
                        height={80}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{property.title}</h3>
                        <p className="text-sm text-gray-400">{property.location}</p>
                        <p className="text-sm font-bold text-yellow-400 mt-1">
                          {property.currency} {property.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Order: {index + 1}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeFromFeatured(property._id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Available Properties */}
        <Card className="bg-gray-800/50 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">Available Properties</CardTitle>
          </CardHeader>
          <CardContent>
            {nonFeaturedProperties.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                All properties are featured or no properties available.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {nonFeaturedProperties.map((property) => (
                  <div
                    key={property._id}
                    className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700"
                  >
                    <Image
                      src={property.images[0]}
                      alt={property.title}
                      width={80}
                      height={80}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-white text-sm">{property.title}</h3>
                      <p className="text-xs text-gray-400">{property.location}</p>
                      <p className="text-sm font-bold text-yellow-400 mt-1">
                        {property.currency} {property.price.toLocaleString()}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => addToFeatured(property._id)}
                      disabled={featuredProperties.length >= 8}
                      className="bg-yellow-500 hover:bg-yellow-600 text-gray-900"
                    >
                      Add
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
