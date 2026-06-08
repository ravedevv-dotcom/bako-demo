/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { CARS_DATA, formatNaira, getWhatsAppLink, getCarImages } from './cars';
import CarCard from './CarCard';
import { Car } from './types';
import { Heart, Compass, CheckCircle2, ArrowUpDown, ChevronLeft, ChevronRight, X, Gauge, Cog, Fuel, MapPin, MessageCircle } from 'lucide-react';

interface FavoritesProps {
  favorites: string[];
  onToggleFavorite: (car: Car) => void;
  onViewDetails: (car: Car) => void;
  setCurrentPage: (page: string) => void;
}

export default function Favorites({ favorites, onToggleFavorite, onViewDetails, setCurrentPage }: FavoritesProps) {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [isModalImageLoaded, setIsModalImageLoaded] = useState(false);

  // Compare State System
  const [comparedCars, setComparedCars] = useState<Car[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [compareError, setCompareError] = useState<string | null>(null);

  // Filter CARS_DATA to get only favorited items
  const favoriteCars = CARS_DATA.filter((car) => favorites.includes(car.id));

  const handleToggleCompare = (car: Car) => {
    setComparedCars((prev) => {
      const isAlreadyAdded = prev.some((c) => c.id === car.id);
      if (isAlreadyAdded) {
        setCompareError(null);
        return prev.filter((c) => c.id !== car.id);
      }
      if (prev.length >= 3) {
        setCompareError("Limit: 3 cars selected");
        return prev;
      }
      setCompareError(null);
      return [...prev, car];
    });
  };

  const handleCloseModal = () => {
    setSelectedCar(null);
    setActiveImageIndex(0);
    setIsVideoActive(false);
    setIsModalImageLoaded(false);
  };

  const handleViewSpecDetails = (car: Car) => {
    setSelectedCar(car);
    setActiveImageIndex(0);
    setIsVideoActive(!!car.videoUrl);
    setIsModalImageLoaded(false);
  };

  useEffect(() => {
    setIsModalImageLoaded(false);
  }, [activeImageIndex, selectedCar]);

  const modalImages = selectedCar ? getCarImages(selectedCar) : [];

  return (
    <div id="favorites-page" className="bg-[#0a0a0a] min-h-screen text-stone-300 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-16 text-left flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500 fill-red-500/80" />
              <span>Saved Showroom Lot</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-stone-100 mt-3">
              My <span className="italic text-[#a67c52]">Favorites</span>
            </h1>
            <p className="text-stone-500 font-sans text-xs mt-3 leading-relaxed max-w-xl">
              Keep track of verified vehicles that match your style. Revisit specifications, contrast models side-by-side, or inquire instantly via WhatsApp.
            </p>
          </div>

          {/* Compare Trigger button (floats right if items selected) */}
          {comparedCars.length > 0 && (
            <div className="flex flex-col items-end gap-1.5 animate-fadeIn">
              <button
                onClick={() => setShowCompareModal(true)}
                className="bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-extrabold font-mono tracking-widest text-[10px] uppercase py-3 px-6 rounded-none flex items-center space-x-2 transition-all cursor-pointer shadow-lg"
              >
                <ArrowUpDown className="w-4 h-4" />
                <span>Compare {comparedCars.length} Selected</span>
              </button>
              {compareError && (
                <span className="text-red-400 text-[10px] font-mono uppercase tracking-wider">{compareError}</span>
              )}
            </div>
          )}
        </div>

        {/* Saved Grid Output */}
        {favoriteCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fadeIn" id="favorites-grid">
            {favoriteCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onViewDetails={handleViewSpecDetails}
                onToggleCompare={handleToggleCompare}
                isCompared={comparedCars.some((c) => c.id === car.id)}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        ) : (
          /* Empty Favorites Card */
          <div className="bg-[#0b0b0b] rounded-sm p-16 border border-stone-800 text-center max-w-xl mx-auto my-12 animate-fadeIn" id="saved-empty-state">
            <Heart className="w-12 h-12 text-[#8b5e3c]/40 mx-auto mb-4" />
            <h3 className="text-lg font-serif font-light text-stone-100 uppercase tracking-widest">Your Private Garage is Empty</h3>
            <p className="text-xs text-stone-500 mt-2 leading-relaxed font-sans max-w-sm mx-auto">
              You haven't favorited any vehicles yet. Explore Abuja showroom lots and tap the Heart icon on any stock item.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setCurrentPage('inventory')}
                className="bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-extrabold font-mono tracking-widest text-[10px] uppercase px-6 py-3 rounded-none transition-colors cursor-pointer"
              >
                Browse Our Showroom
              </button>
            </div>
          </div>
        )}

        {/* Detailed Car Specifications Overlay Modal */}
        {selectedCar && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm overflow-y-auto animate-fadeIn" id="fav-specs-modal">
            <div className="bg-[#0a0a0a] border border-stone-800 rounded-sm overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl relative my-8 h-auto md:h-[620px]">
              
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-3 right-3 md:top-4 md:right-4 z-30 bg-black/60 hover:bg-black/80 text-stone-300 hover:text-white p-2 border border-stone-800 rounded-none transition-colors cursor-pointer"
                aria-label="Close specifications panel"
                id="close-fav-specs-modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Specification Visual Side */}
              <div className="md:w-1/2 bg-stone-950 flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-850 h-auto md:h-full">
                
                {/* Main Visual Viewport */}
                <div className="relative w-full h-[45vh] md:h-auto md:flex-grow bg-black flex items-center justify-center overflow-hidden md:min-h-0">
                  {!isVideoActive && !isModalImageLoaded && (
                    <div className="absolute inset-0 bg-stone-950 flex flex-col items-center justify-center animate-pulse z-20">
                      <div className="w-10 h-10 rounded-full border-2 border-[#8b5e3c]/10 border-t-[#8b5e3c] animate-spin mb-3" />
                      <span className="text-[9px] font-mono tracking-widest text-[#a67c52] uppercase font-semibold">Loading High-Res Lot Asset...</span>
                    </div>
                  )}
                  {isVideoActive && selectedCar.videoUrl ? (
                    <video
                      src={selectedCar.videoUrl || null}
                      className="w-full h-full object-cover absolute inset-0 brightness-95"
                      controls
                      autoPlay
                      muted
                      playsInline
                      loop
                    />
                  ) : (
                    <img
                      src={modalImages[activeImageIndex] || null}
                      alt={`${selectedCar.make} ${selectedCar.model} view ${activeImageIndex + 1}`}
                      referrerPolicy="no-referrer"
                      onLoad={() => setIsModalImageLoaded(true)}
                      className={`w-full h-full object-cover absolute inset-0 brightness-90 transition-all duration-300 ${
                        isModalImageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-98'
                      }`}
                    />
                  )}
                  
                  {/* Visual Gradient covers */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Left/Right control buttons inside overlay modal */}
                  {!isVideoActive && modalImages.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex((prev) => (prev === 0 ? modalImages.length - 1 : prev - 1));
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black border border-stone-850 text-white p-2 transition-colors cursor-pointer z-10"
                        aria-label="Previous view"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex((prev) => (prev === modalImages.length - 1 ? 0 : prev + 1));
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black border border-stone-850 text-white p-2 transition-colors cursor-pointer z-10"
                        aria-label="Next view"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  {/* Small indicator dots for multiple images */}
                  {!isVideoActive && modalImages.length > 1 && (
                    <div className="absolute top-4 left-4 hidden sm:flex space-x-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 border border-stone-850 z-10 font-mono text-[9px] text-stone-300 animate-fadeIn">
                      <span>VIEW {activeImageIndex + 1} OF {modalImages.length}</span>
                    </div>
                  )}

                  {/* Small video badge indicator */}
                  {selectedCar.videoUrl && !isVideoActive && (
                    <div className="absolute top-4 right-14 hidden sm:flex space-x-1.5 bg-[#8b5e3c] px-3 py-1.5 z-10 font-mono text-[9px] text-black font-extrabold uppercase">
                      <span className="animate-pulse mr-1">▶</span> VIDEO TOUR AVAILABLE
                    </div>
                  )}
                </div>

                {/* Thumbnails list row statically separated at the bottom of the visual stage */}
                {(modalImages.length + (selectedCar.videoUrl ? 1 : 0)) > 1 && (
                  <div className="bg-[#070707] p-4 border-t border-stone-850 flex gap-2 overflow-x-auto scrollbar-hide w-full shrink-0">
                    {modalImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setActiveImageIndex(i);
                          setIsVideoActive(false);
                        }}
                        className={`w-14 h-10 border transition-all shrink-0 cursor-pointer overflow-hidden relative ${
                          !isVideoActive && i === activeImageIndex ? 'border-[#8b5e3c] scale-105' : 'border-stone-850 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img || null} alt="" className="w-full h-full object-cover animate-fadeIn" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                    {selectedCar.videoUrl && (
                      <button
                        type="button"
                        onClick={() => setIsVideoActive(true)}
                        className={`w-14 h-10 border transition-all shrink-0 cursor-pointer flex flex-col items-center justify-center bg-[#8b5e3c]/20 font-mono text-[8.5px] uppercase tracking-wider font-extrabold relative ${
                          isVideoActive ? 'border-[#8b5e3c] text-[#8b5e3c] scale-105' : 'border-[#291e14] text-stone-300 hover:text-white hover:border-[#8b5e3c] opacity-80 hover:opacity-100'
                        }`}
                        aria-label="Watch Walkaround Video"
                      >
                        <span className="text-[10px] mb-0.5 text-[#8b5e3c] animate-pulse">▶</span>
                        <span className="text-[7px] leading-none tracking-widest font-bold">VIDEO</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Data Specifications Side */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh] md:max-h-full text-left bg-[#0a0a0a]">
                <div>
                  {/* Premium Brand Header Block */}
                  <div className="mb-6">
                    <div className="flex items-center space-x-2.5 mb-3.5">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-black bg-[#8b5e3c] py-0.5 px-2">
                        {selectedCar.condition}
                      </span>
                      <span className="text-[9px] font-mono tracking-[0.2em] text-stone-500 uppercase font-bold">
                        Stock Lot #{selectedCar.id.toUpperCase()}
                      </span>
                    </div>
                    <h2 className="text-3xl font-serif font-light tracking-tight text-stone-100 leading-none">
                      {selectedCar.year} {selectedCar.make}
                      <span className="block text-[#a67c52] mt-2.5 font-bold tracking-tight text-3xl font-serif">{selectedCar.model}</span>
                    </h2>
                    <p className="text-stone-400 text-xs flex items-center mt-3.5 font-sans">
                      <MapPin className="w-4 h-4 text-[#8b5e3c] mr-1.5 shrink-0" />
                      <span className="tracking-wide text-stone-400 font-mono text-[10px] uppercase">{selectedCar.location}</span>
                    </p>
                  </div>

                  <div className="flex items-baseline justify-between mb-5 border-t border-b border-stone-850 py-4">
                    <span className="text-2xl font-serif text-[#a67c52] tracking-tight font-semibold">
                      {formatNaira(selectedCar.price)}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500 font-semibold uppercase tracking-wider">Custom Duty Cleared</span>
                  </div>

                  {selectedCar.description && (
                    <div className="mb-6 p-4 bg-stone-900/40 border-l border-[#a67c52] text-stone-300 font-sans text-xs leading-relaxed whitespace-pre-line">
                      {selectedCar.description}
                    </div>
                  )}

                  {/* Secondary specs listing */}
                  <div className="grid grid-cols-2 gap-3 text-xs font-sans text-stone-300 mb-6">
                    <div className="bg-[#0b0b0b] p-3 rounded-none border border-stone-800">
                      <span className="block text-stone-500 text-[9px] font-mono uppercase tracking-widest mb-1">Odometer Mileage</span>
                      <div className="flex items-center space-x-1.5 text-stone-200 font-bold">
                        <Gauge className="w-4 h-4 text-[#8b5e3c]" />
                        <span>{selectedCar.mileage !== undefined && selectedCar.mileage !== null ? `${selectedCar.mileage.toLocaleString()} km` : "—"}</span>
                      </div>
                    </div>
                    <div className="bg-[#0b0b0b] p-3 rounded-none border border-stone-800">
                      <span className="block text-stone-500 text-[9px] font-mono uppercase tracking-widest mb-1">Transmission Box</span>
                      <div className="flex items-center space-x-1.5 text-stone-200 font-bold">
                        <Cog className="w-4 h-4 text-[#8b5e3c]" />
                        <span>{selectedCar.transmission}</span>
                      </div>
                    </div>
                    <div className="bg-[#0b0b0b] p-3 rounded-none border border-stone-800">
                      <span className="block text-stone-500 text-[9px] font-mono uppercase tracking-widest mb-1">Fuel Style</span>
                      <div className="flex items-center space-x-1.5 text-stone-200 font-bold">
                        <Fuel className="w-4 h-4 text-[#8b5e3c]" />
                        <span>{selectedCar.fuel}</span>
                      </div>
                    </div>
                    <div className="bg-[#0b0b0b] p-3 rounded-none border border-stone-800">
                      <span className="block text-stone-500 text-[9px] font-mono uppercase tracking-widest mb-1">Engine Size</span>
                      <div className="flex items-center space-x-1.5 text-stone-200 font-bold">
                        <Gauge className="w-4 h-4 text-[#8b5e3c]" />
                        <span className="truncate">{selectedCar.engine}</span>
                      </div>
                    </div>
                  </div>

                  {/* Additional specifications summary */}
                  <div className="mb-6">
                    <h4 className="text-[10px] font-mono text-[#a67c52] tracking-wider uppercase font-bold mb-2">Key Equipment Features</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCar.features.map((feature, idx) => (
                        <span key={idx} className="bg-stone-900 border border-stone-800 text-stone-400 text-[10px] px-2 py-1 rounded-none font-sans font-medium uppercase">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Secure button link */}
                <div className="border-t border-stone-850 pt-5 mt-4">
                  <a
                    href={getWhatsAppLink(selectedCar, '07058099349')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#8b5e3c] hover:bg-[#a67c52] text-black text-center font-bold font-mono tracking-widest text-xs uppercase py-3.5 px-4 rounded-none flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire / Secure Vehicle Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Brand New Side-by-Side Specifications Comparison Matrix Modal */}
        {showCompareModal && comparedCars.length > 0 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm overflow-y-auto animate-fadeIn" id="comp-modal">
            <div className="bg-[#0a0a0a] border border-stone-800 rounded-sm overflow-hidden max-w-5xl w-full flex flex-col shadow-2xl relative my-8">
              
              {/* Head Section */}
              <div className="flex items-center justify-between p-6 border-b border-stone-800 bg-stone-950">
                <div>
                  <h3 className="text-[10px] font-mono tracking-widest text-[#8b5e3c] uppercase font-bold">
                    Vehicle Spec Match
                  </h3>
                  <h2 className="text-xl font-serif text-stone-100 font-light tracking-tight mt-1">
                    Comparing {comparedCars.length} selected models
                  </h2>
                </div>
                <button
                  onClick={() => setShowCompareModal(false)}
                  className="bg-black/60 hover:bg-black/80 text-stone-400 hover:text-white p-2 border border-stone-850 rounded-none transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Comparison table matrix body */}
              <div className="overflow-x-auto p-6 md:p-8">
                <table className="w-full border-collapse text-left font-mono text-[11px] text-stone-300">
                  <thead>
                    <tr className="border-b border-stone-800">
                      <th className="py-4 px-3 text-stone-500 tracking-wider uppercase text-[10px] w-1/4">Specification</th>
                      {comparedCars.map((car) => (
                        <th key={car.id} className="py-4 px-4 w-1/4">
                          <div className="flex flex-col">
                            <span className="text-[9px] font-bold text-[#8b5e3c] uppercase tracking-widest leading-none mb-1">
                              {car.make}
                            </span>
                            <span className="text-stone-100 font-serif font-medium text-sm leading-tight">
                              {car.model}
                            </span>
                            <span className="text-[10px] text-stone-500 mt-1 font-semibold">
                              {car.year} • {car.condition}
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-850">
                    {/* Rows of technical components */}
                    <tr>
                      <td className="py-4 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Lot Price</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-4 px-4 text-[#a67c52] font-serif text-sm font-semibold">{formatNaira(car.price)}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Mileage Odometer</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-4 px-4 font-bold text-stone-250">
                          {car.mileage !== undefined && car.mileage !== null ? `${car.mileage.toLocaleString()} KM` : "—"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Transmission Box</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-4 px-4">{car.transmission}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Fuel Configuration</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-4 px-4">{car.fuel}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Engine Core</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-4 px-4 italic text-stone-300">{car.engine}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Exterior Body Color</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-4 px-4">{car.exteriorColor}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Interior Leather Color</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-4 px-4">{car.interiorColor}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-3 text-stone-400 uppercase tracking-wider font-semibold text-[10px]">Secure Purchase</td>
                      {comparedCars.map((car) => (
                        <td key={car.id} className="py-3 px-4">
                          <a
                            href={getWhatsAppLink(car, '07058099349')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex bg-[#8b5e3c] hover:bg-[#a67c52] text-black shrink-0 font-bold font-mono tracking-widest text-[9px] uppercase px-3 py-2 rounded-none transition-all items-center gap-1 cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Inquire</span>
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Compare actions strip */}
              <div className="bg-stone-950 p-4 border-t border-stone-800/80 flex justify-end gap-3.5">
                <button
                  onClick={() => {
                    setComparedCars([]);
                    setShowCompareModal(false);
                  }}
                  className="bg-stone-900 border border-stone-800 hover:bg-stone-800 text-stone-300 font-mono tracking-widest text-[10px] uppercase py-2 px-4 rounded-none cursor-pointer"
                >
                  Clear Comparison
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
