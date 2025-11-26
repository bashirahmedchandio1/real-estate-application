'use client';

import { Home } from 'lucide-react';

interface PageLoaderProps {
    message?: string;
}

/**
 * Reusable page loader component
 * Can be used anywhere in the application for consistent loading states
 */
export function PageLoader({ message = 'Loading...' }: PageLoaderProps) {
    return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center gap-4">
                {/* Animated Logo */}
                <div className="relative">
                    {/* Pulsing Circle Background */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div
                            className="w-16 h-16 rounded-full bg-blue-100 animate-ping opacity-75"
                            style={{ animationDuration: '1.5s' }}
                        ></div>
                    </div>

                    {/* Logo Container */}
                    <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
                        <Home
                            className="w-8 h-8 text-white animate-pulse"
                            style={{ animationDuration: '2s' }}
                        />
                    </div>
                </div>

                {/* Loading Text */}
                <div className="flex flex-col items-center gap-2">
                    <p className="text-gray-600 font-medium">{message}</p>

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

/**
 * Inline spinner component for buttons and small areas
 */
export function Spinner({ className = 'w-5 h-5' }: { className?: string }) {
    return (
        <div
            className={`animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 ${className}`}
            style={{ animationDuration: '0.8s' }}
        ></div>
    );
}

/**
 * Full page loader with overlay
 */
export function FullPageLoader({ message = 'Loading...' }: PageLoaderProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4">
                {/* Animated Logo */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div
                            className="w-20 h-20 rounded-full bg-blue-100 animate-ping opacity-75"
                            style={{ animationDuration: '1.5s' }}
                        ></div>
                    </div>

                    <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl">
                        <Home
                            className="w-10 h-10 text-white animate-pulse"
                            style={{ animationDuration: '2s' }}
                        />
                    </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <p className="text-gray-700 font-medium text-lg">{message}</p>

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
