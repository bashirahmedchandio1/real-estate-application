import { DashboardShell } from "@/components/admin/DashboardShell";
import { PropertyForm } from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Add New Property</h1>
          <p className="text-gray-400">Create a new property listing</p>
        </div>

        <PropertyForm />
      </div>
    </DashboardShell>
  );
}
