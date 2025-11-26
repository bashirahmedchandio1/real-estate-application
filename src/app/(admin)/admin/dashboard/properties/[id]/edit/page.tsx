import { DashboardShell } from "@/components/admin/DashboardShell";
import { PropertyForm } from "@/components/admin/PropertyForm";
import connectDB from "@/lib/db";
import Property from "@/models/Property";
import { notFound } from "next/navigation";

interface EditPropertyPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getProperty(id: string) {
  await connectDB();
  const property = await Property.findById(id).lean();
  
  if (!property) {
    return null;
  }

  // Convert MongoDB document to plain object
  return JSON.parse(JSON.stringify(property));
}

export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    notFound();
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Edit Property</h1>
          <p className="text-gray-400">Update property details</p>
        </div>

        <PropertyForm initialData={property} propertyId={id} />
      </div>
    </DashboardShell>
  );
}
