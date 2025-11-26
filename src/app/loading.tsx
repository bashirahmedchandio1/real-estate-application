'use client';

import { Home } from 'lucide-react';

export default function Loading() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4">
                {/* Animated Logo */}
                <div className="relative">
                    {/* Pulsing Circle Background */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-blue-100 animate-ping opacity-75" style={{ animationDuration: '1.5s' }}></div>
                    </div>

                    {/* Logo Container */}
                    <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
                        <Home className="w-12 h-12 text-white animate-pulse" style={{ animationDuration: '1.8s' }} />
                    </div>
                </div>

                {/* Brand Name */}
                <div className="flex flex-col items-center gap-2">
                    <h2 className="text-2xl font-bold text-blue-600 animate-pulse" style={{ animationDuration: '2.2s' }}>
                        Wonre
                    </h2>

                    {/* Loading Dots */}
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms', animationDuration: '1s' }}></div>
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms', animationDuration: '1s' }}></div>
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms', animationDuration: '1s' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
