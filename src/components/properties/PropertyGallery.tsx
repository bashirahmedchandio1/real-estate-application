'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ImageIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="w-full h-[60vh] md:h-[70vh] bg-gray-900 grid grid-cols-1 md:grid-cols-4 gap-2 p-2">
      {/* Main Image */}
      <div 
        className="relative md:col-span-3 h-full rounded-xl overflow-hidden group cursor-pointer"
        onClick={() => { setCurrentImageIndex(0); setIsOpen(true); }}
      >
        <Image
          src={images[0]}
          alt={title}
          fill
          priority
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
      </div>

      {/* Side Images */}
      <div className="hidden md:flex flex-col gap-2 h-full">
        <div 
            className="relative flex-1 rounded-xl overflow-hidden group cursor-pointer"
            onClick={() => { if(images[1]) { setCurrentImageIndex(1); setIsOpen(true); } }}
        >
          {images[1] ? (
            <Image
              src={images[1]}
              alt={`${title} - 2`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
             <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-600">No Image</div>
          )}
        </div>
        <div 
            className="relative flex-1 rounded-xl overflow-hidden group cursor-pointer"
            onClick={() => { if(images[2]) { setCurrentImageIndex(2); setIsOpen(true); } }}
        >
          {images[2] ? (
            <Image
              src={images[2]}
              alt={`${title} - 3`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-600">No Image</div>
          )}
           {/* View All Button Overlay on the last visible image */}
           <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-white font-medium flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> View All
              </span>
           </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 z-20 md:hidden">
        <Button 
            variant="secondary" 
            onClick={() => setIsOpen(true)}
            className="gap-2"
        >
            <ImageIcon className="w-4 h-4" />
            View All Photos ({images.length})
        </Button>
      </div>
      
      {/* Dialog for full gallery */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl w-full h-[80vh] p-0 overflow-hidden bg-black border-none">
            <div className="relative w-full h-full flex items-center justify-center bg-black/95">
                 <Image
                  src={images[currentImageIndex]}
                  alt={`${title} - ${currentImageIndex + 1}`}
                  fill
                  className="object-contain"
                />
                 
                 {/* Navigation Buttons */}
                 {images.length > 1 && (
                   <>
                     <Button 
                        variant="ghost" 
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full w-12 h-12 p-0"
                        onClick={(e) => { e.stopPropagation(); prevImage(); }}
                     >
                        <ChevronLeft className="w-8 h-8" />
                     </Button>
                     <Button 
                        variant="ghost" 
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full w-12 h-12 p-0"
                        onClick={(e) => { e.stopPropagation(); nextImage(); }}
                     >
                        <ChevronRight className="w-8 h-8" />
                     </Button>
                   </>
                 )}

                 {/* Counter */}
                 <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white bg-black/50 px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {images.length}
                 </div>

                 <Button 
                    variant="ghost" 
                    className="absolute top-4 right-4 text-white hover:bg-white/20 z-50"
                    onClick={() => setIsOpen(false)}
                 >
                    <X className="w-6 h-6" />
                 </Button>
            </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
