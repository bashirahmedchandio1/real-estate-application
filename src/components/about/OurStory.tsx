"use client";

import Image from 'next/image';

export default function OurStory() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[500px] rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop&q=80"
              alt="Luxury real estate team"
              fill
              className="object-cover"
              priority
            />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Crafted for the Extraordinary
            </h2>
            
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Founded with an unwavering commitment to excellence, Wonre has redefined luxury real estate across the Middle East and beyond. Our journey began with a simple yet profound vision: to create extraordinary experiences for the world&apos;s most discerning clients.
              </p>
              
              <p>
                Every property we represent, every client we serve, and every transaction we facilitate reflects our dedication to perfection. We don&apos;t just sell properties—we curate lifestyles and preserve legacies.
              </p>
              
              <p>
                From the gleaming towers of Dubai to the historic estates of London, Wonre has become synonymous with exclusivity, integrity, and unparalleled service in the ultra-luxury market.
              </p>
              
              <p>
                Our client-first philosophy ensures that every interaction is tailored to exceed expectations, making us the trusted partner for royalty, business leaders, and visionaries worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}