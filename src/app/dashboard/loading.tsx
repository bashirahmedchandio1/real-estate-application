'use client';

import { Loader2 } from 'lucide-react';

export default function DashboardLoading() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <Loader2
                    className="w-12 h-12 animate-spin text-blue-600"
                    style={{ animationDuration: '1s' }}
                />
                <p className="text-gray-600 font-medium">Loading dashboard...</p>
            </div>
        </div>
    );
}
