/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Gauge, Fuel, Cog, MapPin, MessageCircle, ChevronRight, CheckCircle2, ShieldAlert, ArrowUpDown, ChevronLeft, Heart } from 'lucide-react';
import { Car } from './types';
import { formatNaira, getWhatsAppLink, getCarImages } from './cars';

interface CarCardProps {
  key?: string | number;
  car: Car;
  onViewDetails?: (car: Car) => void;
  onToggleCompare?: (car: Car) => void;
  isCompared?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (car: Car) => void;
}

export default function CarCard({ car, onViewDetails, onToggleCompare, isCompared, isFavorite, onToggleFavorite }: CarCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const images = getCarImages(car);

  // Reset image loaded state when image index changes
  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsImageLoaded(false);
    setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsImageLoaded(false);
    setCurrentImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const getConditionColor = (cond: string) => {
    switch (cond) {
      case 'Brand New':
        return 'bg-amber-900/40 text-amber-200 border-amber-800/40';
      case 'Tokunbo (Foreign Used)':
        return 'bg-stone-800 text-stone-200 border-stone-700/60';
      default:
        return 'bg-stone-900/50 text-stone-300 border-stone-800/80';
    }
  };

  return (
    <div
      id={`car-card-${car.id}`}
      className="bg-[#0b0b0b] rounded-sm overflow-hidden border border-stone-800 hover:border-[#8b5e3c]/40 transition-all duration-300 flex flex-col h-full shadow-lg text-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-900 group/image-container">
        {/* Shimmer Preloader Template */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-stone-950 flex flex-col items-center justify-center animate-pulse z-15">
            <div className="w-8 h-8 rounded-full border-2 border-[#8b5e3c]/20 border-t-[#8b5e3c] animate-spin mb-1.5" />
            <span className="text-[8px] font-mono tracking-widest text-[#a67c52] uppercase font-bold">Loading Bako Lot...</span>
          </div>
        )}
        {car.videoUrl && (isHovered || images.length === 0) ? (
          <video
            src={car.videoUrl || null}
            className="w-full h-full object-cover absolute inset-0 transition-all duration-500 z-10 brightness-95"
            autoPlay
            muted
            playsInline
            loop
            onLoadedData={() => setIsImageLoaded(true)}
          />
        ) : (
          <img
            src={images[currentImgIndex] || null}
            alt={`${car.make} ${car.model} view ${currentImgIndex + 1}`}
            referrerPolicy="no-referrer"
            onLoad={() => setIsImageLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${
              isImageLoaded ? 'opacity-100' : 'opacity-0 scale-95'
            }`}
            style={{ transform: isHovered && currentImgIndex === 0 && isImageLoaded ? 'scale(1.03)' : 'scale(1)' }}
          />
        )}
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-black/10 to-transparent pointer-events-none" />

        {/* Swipe/Click Arrows (visible on hover) */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              type="button"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 border border-stone-800 text-stone-300 hover:text-white p-1 rounded-none opacity-0 group-hover/image-container:opacity-100 transition-opacity duration-200 z-20 cursor-pointer"
              aria-label="Previous view"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNextImage}
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 border border-stone-800 text-stone-300 hover:text-white p-1 rounded-none opacity-0 group-hover/image-container:opacity-100 transition-opacity duration-200 z-20 cursor-pointer"
              aria-label="Next view"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </>
        )}

        {/* Carousel indicator dots */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-4 flex space-x-1 z-10">
            {images.map((_, i) => (
              <span
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  i === currentImgIndex ? 'bg-[#8b5e3c] w-3' : 'bg-stone-500/60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Favorite Button */}
        {onToggleFavorite && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(car);
            }}
            type="button"
            className="absolute top-4 right-4 bg-black/60 hover:bg-black border border-stone-800 text-stone-300 hover:text-red-500 p-2 rounded-none transition-all duration-200 z-10 cursor-pointer"
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Heart className={`w-4 h-4 transition-colors ${isFavorite ? 'fill-red-500 text-red-500' : 'text-stone-300'}`} />
          </button>
        )}

        {/* Condition Badge */}
        <span className={`absolute top-4 left-4 text-[9px] font-mono font-semibold tracking-widest uppercase px-2 py-1 rounded-none border ${getConditionColor(car.condition)}`}>
          {car.condition}
        </span>

        {/* Video Tour Badge (if video exists for car) */}
        {car.videoUrl && (
          <span className="absolute top-12 left-4 text-[8px] font-mono tracking-widest uppercase flex items-center bg-[#8b5e3c] text-black px-2 py-1 rounded-none font-bold shadow-md border border-[#8b5e3c]">
            <span className="mr-1 text-[9px] animate-pulse">▶</span> VIDEO TOUR
          </span>
        )}

        {/* Location Badge */}
        <span className="absolute bottom-4 left-4 text-[10px] font-mono tracking-wider uppercase flex items-center bg-black/75 backdrop-blur-md text-stone-400 px-2 py-0.5 rounded-none border border-stone-800">
          <MapPin className="w-3 h-3 mr-1 text-[#8b5e3c]" />
          <span>ABUJA LOT</span>
        </span>
      </div>


      {/* Card Content */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-xs font-mono tracking-[0.2em] text-[#8b5e3c] uppercase font-bold leading-none mb-1">
                {car.make}
              </p>
              <h3 className="text-md font-serif font-medium tracking-tight text-stone-200 transition-colors leading-tight">
                {car.model}
              </h3>
            </div>
            <span className="text-[10px] font-mono text-stone-400 bg-stone-900 px-2 py-0.5 border border-stone-800 rounded-none">
              {car.year}
            </span>
          </div>

          {/* Pricing */}
          <div className="mt-3 mb-4">
            <span className="text-xl font-serif text-[#a67c52] tracking-tight font-semibold">
              {formatNaira(car.price)}
            </span>
            <span className="text-[9px] font-mono text-stone-500 block tracking-wide uppercase mt-0.5">OUTRIGHT SALE • NEGOTIABLE</span>
          </div>

          <hr className="border-stone-850 my-3" />

          {/* Elegant Single Line Specs Row */}
          <div className="text-[10px] font-mono tracking-widest text-[#a67c52] mb-5 uppercase mt-3.5 flex flex-wrap gap-x-2 gap-y-1 items-center font-bold">
            {car.mileage !== undefined && car.mileage !== null && (
              <>
                <span>{car.mileage.toLocaleString()} KM</span>
                <span className="text-[#8b5e3c]/40">•</span>
              </>
            )}
            <span>{car.transmission}</span>
            <span className="text-[#8b5e3c]/40">•</span>
            <span>{car.fuel}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 mt-auto">
          {/* WhatsApp Direct Chat */}
          <a
            href={getWhatsAppLink(car, '07058099349')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#8b5e3c] hover:bg-[#a67c52] text-black text-center font-bold font-mono tracking-widest text-xs uppercase py-2.5 px-4 rounded-none flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>INQUIRE VIA WHATSAPP</span>
          </a>

          {/* View Details / Compare Row */}
          <div className="grid grid-cols-2 gap-2">
            {onViewDetails && (
              <button
                onClick={() => onViewDetails(car)}
                className="w-full bg-[#0d0d0d] hover:bg-[#151515] text-stone-400 hover:text-white font-mono tracking-wider uppercase text-[10px] py-2 px-1 rounded-none flex items-center justify-center space-x-1 transition-all duration-200 border border-stone-850 cursor-pointer"
              >
                <span>CAR SPEC</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}

            {onToggleCompare && (
              <button
                onClick={() => onToggleCompare(car)}
                className={`w-full font-mono tracking-wider uppercase text-[10px] py-2 px-1 rounded-none flex items-center justify-center space-x-1 transition-all duration-200 border cursor-pointer ${
                  isCompared
                    ? 'bg-[#8b5e3c]/20 text-[#a67c52] border-[#8b5e3c]'
                    : 'bg-[#050505] hover:bg-[#101010] text-stone-400 hover:text-stone-300 border-stone-850'
                }`}
              >
                {isCompared ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#a67c52]" />
                    <span>Selected</span>
                  </>
                ) : (
                  <>
                    <ArrowUpDown className="w-3 h-3" />
                    <span>Compare</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
