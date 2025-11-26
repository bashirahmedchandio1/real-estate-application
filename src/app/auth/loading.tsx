'use client';

import { Home } from 'lucide-react';

export default function AuthLoading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50">
            <div className="flex flex-col items-center gap-4">
                {/* Animated Logo */}
                <div className="relative">
                    {/* Pulsing Circle Background */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div
                            className="w-20 h-20 rounded-full bg-blue-200 animate-ping opacity-75"
                            style={{ animationDuration: '1.5s' }}
                        ></div>
                    </div>

                    {/* Logo Container */}
                    <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl">
                        <Home
                            className="w-10 h-10 text-white animate-pulse"
                            style={{ animationDuration: '2s' }}
                        />
                    </div>
                </div>

                {/* Loading Text */}
                <div className="flex flex-col items-center gap-2">
                    <h2 className="text-xl font-bold text-blue-600">
                        Loading...
                    </h2>

                    {/* Loading Dots */}
                    <div className="flex gap-1">
                        <div
                            className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"
                            style={{ animationDelay: '0ms', animationDuration: '1s' }}
                        ></div>
                        <div
                            className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"
                            style={{ animationDelay: '150ms', animationDuration: '1s' }}
                        ></div>
                        <div
                            className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"
                            style={{ animationDelay: '300ms', animationDuration: '1s' }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
