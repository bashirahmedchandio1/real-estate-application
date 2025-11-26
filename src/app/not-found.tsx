"use client";

import Link from "next/link";
import { Home, Search, ArrowLeft, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl w-full relative z-10">
        <div className="text-center space-y-8">
          {/* 404 Number with Gradient */}
          <div className="relative">
            <h1 className="text-[180px] md:text-[240px] font-black leading-none bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient-x select-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPin className="w-24 h-24 md:w-32 md:h-32 text-blue-500/20 animate-bounce" />
            </div>
          </div>

          {/* Error Message */}
          <div className="space-y-4 -mt-8">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 animate-fade-in-up">
              Property Not Found
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              Oops! The page you&apos;re looking for seems to have been sold or doesn&apos;t exist. 
              Let&apos;s help you find your way back home.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in-up animation-delay-400">
            <Button
              onClick={() => router.back()}
              variant="outline"
              size="lg"
              className="group relative overflow-hidden bg-white hover:bg-gray-50 border-2 border-gray-300 hover:border-blue-500 transition-all duration-300 min-w-[200px]"
            >
              <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform duration-300" />
              Go Back
            </Button>

            <Link href="/">
              <Button
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 min-w-[200px]"
              >
                <Home className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Back to Home
              </Button>
            </Link>

            <Link href="/properties">
              <Button
                size="lg"
                variant="outline"
                className="group relative overflow-hidden bg-white hover:bg-blue-50 border-2 border-blue-500 text-blue-600 hover:text-blue-700 transition-all duration-300 min-w-[200px]"
              >
                <Search className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                Browse Properties
              </Button>
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="pt-12 animate-fade-in-up animation-delay-600">
            <p className="text-sm text-gray-500 mb-4">Popular Pages:</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { href: "/", label: "Home" },
                { href: "/properties", label: "Properties" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
