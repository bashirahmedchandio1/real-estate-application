import { DashboardShell } from "@/components/admin/DashboardShell";
import { StatsCard } from "@/components/admin/StatsCard";
import { Building2, DollarSign, Key, TrendingUp } from "lucide-react";
import connectDB from "@/lib/db";
import Property from "@/models/Property";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

async function getStats() {
  await connectDB();

  const [total, forSale, forRent, sold, featured] = await Promise.all([
    Property.countDocuments(),
    Property.countDocuments({ status: "For Sale" }),
    Property.countDocuments({ status: "For Rent" }),
    Property.countDocuments({ status: "Sold" }),
    Property.countDocuments({ featured: true }),
  ]);

  return { total, forSale, forRent, sold, featured };
}

async function getRecentProperties() {
  await connectDB();
  
  const properties = await Property.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select("title price status type createdAt")
    .lean();

  return properties;
}

export default async function AdminDashboardPage() {
  const stats = await getStats();
  const recentProperties = await getRecentProperties();

  return (
    <DashboardShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here&apos;s what&apos;s happening with your properties.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Properties"
            value={stats.total}
            icon={Building2}
            gradient="from-blue-500 to-blue-600"
          />
          <StatsCard
            title="For Sale"
            value={stats.forSale}
            icon={DollarSign}
            gradient="from-green-500 to-green-600"
          />
          <StatsCard
            title="For Rent"
            value={stats.forRent}
            icon={Key}
            gradient="from-purple-500 to-purple-600"
          />
          <StatsCard
            title="Featured"
            value={stats.featured}
            icon={TrendingUp}
            gradient="from-yellow-500 to-amber-600"
          />
        </div>

        {/* Recent Properties */}
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl text-white">Recent Properties</CardTitle>
            <Link href="/admin/dashboard/properties">
              <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:text-white">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProperties.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No properties yet. Create your first property!</p>
              ) : (
                recentProperties.map((property) => (
                  <div
                    key={property._id.toString()}
                    className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-gray-600 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1">{property.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <span className="px-2 py-1 bg-gray-800 rounded text-xs">{property.type}</span>
                        <span className="px-2 py-1 bg-gray-800 rounded text-xs">{property.status}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-yellow-400">${property.price.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(property.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/admin/dashboard/properties/new">
                <Button className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-gray-900 font-semibold">
                  Add New Property
                </Button>
              </Link>
              <Link href="/admin/dashboard/properties">
                <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:text-white">
                  Manage Properties
                </Button>
              </Link>
              <Link href="/admin/dashboard/featured">
                <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:text-white">
                  Manage Featured
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
