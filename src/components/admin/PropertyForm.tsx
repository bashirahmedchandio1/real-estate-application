import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, X, Plus } from "lucide-react";
import { PropertyFormData } from "@/types/admin";

interface PropertyFormProps {
  initialData?: Partial<PropertyFormData>;
  propertyId?: string;
}

const PROPERTY_TYPES = ["House", "Apartment", "Condo", "Villa", "Penthouse", "Townhouse", "Land", "Commercial"];
const PROPERTY_STATUSES = ["For Sale", "For Rent", "Sold"];
const COMMON_AMENITIES = [
  "Pool", "Garden", "Garage", "Gym", "Security", "Balcony",
  "Elevator", "Parking", "Air Conditioning", "Heating",
  "Fireplace", "Walk-in Closet", "Laundry Room", "Pet Friendly"
];

export function PropertyForm({ initialData, propertyId }: PropertyFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>(initialData?.images || []);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(initialData?.amenities || []);
  const [customAmenity, setCustomAmenity] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm<PropertyFormData>({    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      price: initialData?.price || 0,
      currency: initialData?.currency || "USD",
      location: initialData?.location || "",
      type: initialData?.type || "House",
      status: initialData?.status || "For Sale",
      bedrooms: initialData?.bedrooms || 0,
      bathrooms: initialData?.bathrooms || 0,
      area: initialData?.area || 0,
      isPublished: initialData?.isPublished ?? true,
      featured: initialData?.featured || false,
      featuredOrder: initialData?.featuredOrder || 0,
      seo: {
        metaTitle: initialData?.seo?.metaTitle || "",
        metaDescription: initialData?.seo?.metaDescription || "",
      },
      agent: {
        name: initialData?.agent?.name || "",
        email: initialData?.agent?.email || "",
        phone: initialData?.agent?.phone || "",
        image: initialData?.agent?.image || "",
      },
    },
  });

  const onSubmit = async (data: PropertyFormData) => {
    if (images.length === 0) {
      alert("Please add at least one image");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...data,
        images,
        amenities: selectedAmenities,
      };

      const url = propertyId ? `/api/properties/${propertyId}` : "/api/properties";
      const method = propertyId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        router.push("/admin/dashboard/properties");
        router.refresh();
      } else {
        alert(result.error || "Failed to save property");
      }
    } catch (error) {
      console.error("Error saving property:", error);
      alert("An error occurred while saving the property");
    } finally {
      setIsSubmitting(false);
    }
  };

  const addImage = () => {
    if (newImageUrl && !images.includes(newImageUrl)) {
      setImages([...images, newImageUrl]);
      setNewImageUrl("");
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const addCustomAmenity = () => {
    if (customAmenity && !selectedAmenities.includes(customAmenity)) {
      setSelectedAmenities([...selectedAmenities, customAmenity]);
      setCustomAmenity("");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card className="bg-gray-800/50 border-gray-700/50">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Basic Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="title" className="text-gray-300">Property Title *</Label>
              <Input
                id="title"
                {...register("title", { required: "Title is required", minLength: 5 })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="Luxury Villa with Ocean View"
              />
              {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>}
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="description" className="text-gray-300">Description *</Label>
              <textarea
                id="description"
                {...register("description", { required: "Description is required", minLength: 20 })}
                className="w-full min-h-[120px] px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:border-yellow-500 focus:ring-yellow-500/20"
                placeholder="Describe the property in detail..."
              />
              {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>}
            </div>

            <div>
              <Label htmlFor="price" className="text-gray-300">Price *</Label>
              <Input
                id="price"
                type="number"
                {...register("price", { required: "Price is required", min: 0 })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="500000"
              />
            </div>

            <div>
              <Label htmlFor="currency" className="text-gray-300">Currency</Label>
              <Input
                id="currency"
                {...register("currency")}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="USD"
              />
            </div>

            <div>
              <Label htmlFor="location" className="text-gray-300">Location *</Label>
              <Input
                id="location"
                {...register("location", { required: "Location is required" })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="Beverly Hills, CA"
              />
            </div>

            <div>
              <Label htmlFor="type" className="text-gray-300">Property Type *</Label>
              <select
                id="type"
                {...register("type")}
                className="w-full h-10 px-3 bg-gray-900/50 border border-gray-700 rounded-md text-white"
              >
                {PROPERTY_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="status" className="text-gray-300">Status *</Label>
              <select
                id="status"
                {...register("status")}
                className="w-full h-10 px-3 bg-gray-900/50 border border-gray-700 rounded-md text-white"
              >
                {PROPERTY_STATUSES.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Property Details */}
      <Card className="bg-gray-800/50 border-gray-700/50">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Property Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="bedrooms" className="text-gray-300">Bedrooms *</Label>
              <Input
                id="bedrooms"
                type="number"
                {...register("bedrooms", { required: true, min: 0 })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="4"
              />
            </div>

            <div>
              <Label htmlFor="bathrooms" className="text-gray-300">Bathrooms *</Label>
              <Input
                id="bathrooms"
                type="number"
                {...register("bathrooms", { required: true, min: 0 })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="3"
              />
            </div>

            <div>
              <Label htmlFor="area" className="text-gray-300">Area (sqft) *</Label>
              <Input
                id="area"
                type="number"
                {...register("area", { required: true, min: 0 })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="3200"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Images */}
      <Card className="bg-gray-800/50 border-gray-700/50">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Images *</h2>

          <div className="flex gap-2">
            <Input
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Enter image URL"
              className="bg-gray-900/50 border-gray-700 text-white"
            />
            <Button type="button" onClick={addImage} className="bg-yellow-500 hover:bg-yellow-600 text-gray-900">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((url, index) => (
              <div key={index} className="relative group">
                <Image
                  src={url}
                  alt={`Property ${index + 1}`}
                  width={128}
                  height={128}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Amenities */}
      <Card className="bg-gray-800/50 border-gray-700/50">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Amenities</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {COMMON_AMENITIES.map(amenity => (
              <button
                key={amenity}
                type="button"
                onClick={() => toggleAmenity(amenity)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedAmenities.includes(amenity)
                    ? "bg-yellow-500 text-gray-900"
                    : "bg-gray-900/50 text-gray-300 hover:bg-gray-800"
                }`}
              >
                {amenity}
              </button>
            ))}
          </div>

          <div className="flex gap-2 mt-4">
            <Input
              value={customAmenity}
              onChange={(e) => setCustomAmenity(e.target.value)}
              placeholder="Add custom amenity"
              className="bg-gray-900/50 border-gray-700 text-white"
            />
            <Button type="button" onClick={addCustomAmenity} variant="outline" className="border-gray-700 text-gray-300">
              Add
            </Button>
          </div>

          {selectedAmenities.filter(a => !COMMON_AMENITIES.includes(a)).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {selectedAmenities.filter(a => !COMMON_AMENITIES.includes(a)).map(amenity => (
                <span
                  key={amenity}
                  className="px-3 py-1 bg-gray-900 text-gray-300 rounded-full text-sm flex items-center gap-2"
                >
                  {amenity}
                  <button
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Agent Information */}
      <Card className="bg-gray-800/50 border-gray-700/50">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Agent Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="agentName" className="text-gray-300">Agent Name *</Label>
              <Input
                id="agentName"
                {...register("agent.name", { required: true })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="John Doe"
              />
            </div>

            <div>
              <Label htmlFor="agentEmail" className="text-gray-300">Agent Email *</Label>
              <Input
                id="agentEmail"
                type="email"
                {...register("agent.email", { required: true })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="john@wonre.com"
              />
            </div>

            <div>
              <Label htmlFor="agentPhone" className="text-gray-300">Agent Phone *</Label>
              <Input
                id="agentPhone"
                {...register("agent.phone", { required: true })}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="+1 234 567 8900"
              />
            </div>

            <div>
              <Label htmlFor="agentImage" className="text-gray-300">Agent Image URL</Label>
              <Input
                id="agentImage"
                {...register("agent.image")}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="https://..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Publishing Options */}
      <Card className="bg-gray-800/50 border-gray-700/50">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Publishing Options</h2>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register("isPublished")}
                className="w-5 h-5 rounded border-gray-700 bg-gray-900 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-gray-300">Publish this property</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register("featured")}
                className="w-5 h-5 rounded border-gray-700 bg-gray-900 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-gray-300">Mark as featured</span>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* SEO */}
      <Card className="bg-gray-800/50 border-gray-700/50">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">SEO (Optional)</h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="metaTitle" className="text-gray-300">Meta Title</Label>
              <Input
                id="metaTitle"
                {...register("seo.metaTitle")}
                className="bg-gray-900/50 border-gray-700 text-white"
                placeholder="Luxury Villa for Sale in Beverly Hills"
                maxLength={60}
              />
              <p className="text-xs text-gray-500 mt-1">Max 60 characters</p>
            </div>

            <div>
              <Label htmlFor="metaDescription" className="text-gray-300">Meta Description</Label>
              <textarea
                id="metaDescription"
                {...register("seo.metaDescription")}
                className="w-full min-h-[80px] px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-md text-white placeholder:text-gray-500"
                placeholder="Discover this stunning luxury villa..."
                maxLength={160}
              />
              <p className="text-xs text-gray-500 mt-1">Max 160 characters</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-gray-900 font-semibold"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Saving...
            </>
          ) : (
            propertyId ? "Update Property" : "Create Property"
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="border-gray-700 text-gray-300"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
