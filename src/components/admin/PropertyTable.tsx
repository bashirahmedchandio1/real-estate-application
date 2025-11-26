import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { Edit, Trash2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export interface Property {
  _id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  type: string;
  status: string;
  images: string[];
  isPublished: boolean;
  featured: boolean;
}

interface PropertyTableProps {
  properties: Property[];
  onDelete: (id: string) => void;
  onTogglePublish: (id: string, isPublished: boolean) => void;
}

export function PropertyTable({ properties, onDelete, onTogglePublish }: PropertyTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this property?")) {
      return;
    }

    setDeletingId(id);
    await onDelete(id);
    setDeletingId(null);
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-gray-700 hover:bg-gray-800/50">
            <TableHead className="text-gray-300">Property</TableHead>
            <TableHead className="text-gray-300">Price</TableHead>
            <TableHead className="text-gray-300">Type</TableHead>
            <TableHead className="text-gray-300">Status</TableHead>
            <TableHead className="text-gray-300">Published</TableHead>
            <TableHead className="text-gray-300">Featured</TableHead>
            <TableHead className="text-gray-300 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {properties.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-12 text-gray-400">
                No properties found. Create your first property!
              </TableCell>
            </TableRow>
          ) : (
            properties.map((property) => (
              <TableRow
                key={property._id}
                className="border-gray-700 hover:bg-gray-800/30 transition-colors"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      src={property.images[0] || "/placeholder-property.jpg"}
                      alt={property.title}
                      width={64}
                      height={64}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <p className="font-medium text-white">{property.title}</p>
                      <p className="text-sm text-gray-400">{property.location}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-white font-semibold">
                  {property.currency} {property.price.toLocaleString()}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-gray-600 text-gray-300">
                    {property.type}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={property.status === "For Sale" ? "default" : "secondary"}
                    className={
                      property.status === "Sold"
                        ? "bg-gray-600 text-gray-200"
                        : ""
                    }
                  >
                    {property.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <button
                    onClick={() => onTogglePublish(property._id, !property.isPublished)}
                    className={`flex items-center gap-1 text-sm ${
                      property.isPublished ? "text-green-400" : "text-gray-500"
                    }`}
                  >
                    {property.isPublished ? (
                      <>
                        <Eye className="w-4 h-4" />
                        Published
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4" />
                        Draft
                      </>
                    )}
                  </button>
                </TableCell>
                <TableCell>
                  {property.featured && (
                    <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                      Featured
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/dashboard/properties/${property._id}/edit`}>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(property._id)}
                      disabled={deletingId === property._id}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
