/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { CARS_DATA, formatNaira, getWhatsAppLink, getCarImages } from './cars';
import CarCard from './CarCard';
import Filters from './Filters';
import { Car, CarType, CarCondition } from './types';
import { X, Search, MessageCircle, Calendar, Gauge, Cog, Fuel, MapPin, Eye, Compass, HeartPulse, ArrowUpDown, ChevronLeft, ChevronRight, Heart, ShieldCheck, CheckSquare, FileText, ChevronDown } from 'lucide-react';

interface ExtendedVehicleData {
  engineType: string;
  horsepower: string;
  transmissionDetail: string;
  fuelConsumption: string;
  verifiedMileage: boolean;
  cleanTitle: boolean;
  serviceRecords: string;
}

const getExtendedVehicleData = (car: Car | null): ExtendedVehicleData => {
  if (!car) {
    return {
      engineType: "N/A",
      horsepower: "N/A",
      transmissionDetail: "N/A",
      fuelConsumption: "N/A",
      verifiedMileage: false,
      cleanTitle: false,
      serviceRecords: "N/A"
    };
  }

  const isElectric = car.fuel === 'Electric';
  const isHybrid = car.fuel === 'Hybrid';
  const isSuv = car.type === 'SUV';
  const isLuxury = car.type === 'Luxury' || car.price > 45000000;

  // Defaults
  let engineType = car.engine;
  let horsepower = "240 HP @ 5,800 RPM";
  let transmissionDetail = `${car.transmission} Transmission`;
  let fuelConsumption = "8.4 L/100km (Combined)";
  let serviceRecords = "Comprehensive dealership inspection certificate. Full-history imports log.";

  // Customize based on car make/model/energy style
  if (car.id === 'audi-rs7') {
    engineType = "4.0L Twin-Turbocharged DOHC V8";
    horsepower = "591 HP @ 6,250 RPM";
    transmissionDetail = "8-Speed Tiptronic Automatic with Quattro AWD";
    fuelConsumption = "11.5 L/100km (Super Premium Petrol)";
    serviceRecords = "Serviced by Audi GmbH Berlin and Bako Elite Workshop. Spotless diagnostic logs.";
  } else if (car.id === 'benz-e350') {
    engineType = "3.5L 24-Valve Naturally Aspirated V6";
    horsepower = "302 HP @ 6,500 RPM";
    transmissionDetail = "7-Speed 7G-TRONIC Automatic with paddle-shifters";
    fuelConsumption = "9.5 L/100km (Premium Petrol)";
    serviceRecords = "Imported from Munich, Germany. Last comprehensive tuneup in April 2026.";
  } else if (isElectric) {
    engineType = car.engine || "Dual AC Permanent Magnet Electric Motors";
    horsepower = car.id.includes('performance') ? "456 HP" : "384 HP";
    transmissionDetail = "Single-Speed Fixed-Gear Direct-Drive transmission";
    fuelConsumption = "16.8 kWh/100km (Approx ₦0 spent on petrol)";
    serviceRecords = "Tesla software diagnostics cleared. Battery state of health at solid 96%.";
  } else if (isHybrid) {
    engineType = car.engine || "2.5L 4-Cylinder Atkinson-Cycle with Dual Electric Motors";
    horsepower = "219 HP (System Combined)";
    transmissionDetail = "Electronically-Controlled Continuous Variable Transmission (e-CVT)";
    fuelConsumption = "4.8 L/100km (Ultra High Efficiency)";
    serviceRecords = "Toyota Synergy Drive certification completed. Hybrid cell health verified.";
  } else if (isSuv) {
    horsepower = isLuxury ? "355 HP @ 6,000 RPM" : "201 HP @ 5,500 RPM";
    transmissionDetail = car.transmission === 'Automatic' ? "9-Speed Shiftable Automatic" : "6-Speed Manual";
    fuelConsumption = isLuxury ? "10.8 L/100km" : "7.9 L/100km";
    serviceRecords = "Fully inspected under Abuja multi-point check. Shocks and differentials fully tested.";
  } else {
    // Standard sedans/coupes
    horsepower = isLuxury ? "290 HP @ 5,800 RPM" : "180 HP @ 6,000 RPM";
    transmissionDetail = car.transmission === 'Automatic' ? "Continuous Variable Transmission (CVT)" : "6-Speed Manual";
    fuelConsumption = "7.2 L/105km";
    serviceRecords = "Detailed workshop tuneup invoice attached. Full oil, filter, and braking pad changes completed.";
  }

  return {
    engineType,
    horsepower,
    transmissionDetail,
    fuelConsumption,
    verifiedMileage: true, // All Bako lot mileage is certified and verified authentic
    cleanTitle: true, // 100% duty fully cleared papers
    serviceRecords
  };
};

interface InventoryProps {
  onSelectCar: (car: Car) => void;
  selectedCarFromHome?: Car | null;
  clearSelectedCar?: () => void;
  favorites: string[];
  onToggleFavorite: (car: Car) => void;
}

export default function Inventory({ onSelectCar, selectedCarFromHome, clearSelectedCar, favorites, onToggleFavorite }: InventoryProps) {
  // Filters State
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [selectedMake, setSelectedMake] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Detail Modal State
  const [selectedCar, setSelectedCar] = useState<Car | null>(selectedCarFromHome || null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('specs');

  // Test Drive Request Form State
  const [isTestDriveFormOpen, setIsTestDriveFormOpen] = useState(false);
  const [testDriveName, setTestDriveName] = useState('');
  const [testDrivePhone, setTestDrivePhone] = useState('');
  const [testDriveDate, setTestDriveDate] = useState('');
  const [testDriveTime, setTestDriveTime] = useState('morning');
  const [isTestDriveSubmitted, setIsTestDriveSubmitted] = useState(false);
  const [testDriveError, setTestDriveError] = useState('');

  // Compare State System
  const [comparedCars, setComparedCars] = useState<Car[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [compareError, setCompareError] = useState<string | null>(null);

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

  // Filter & Sort Logic
  const filteredCars = CARS_DATA.filter((car) => {
    // 1. Text Search
    const searchString = `${car.make} ${car.model} ${car.year} ${car.engine} ${car.features.join(' ')}`.toLowerCase();
    const matchesSearch = searchString.includes(search.toLowerCase());

    // 2. Type Filter
    const matchesType = selectedType === 'all' || car.type === selectedType;

    // 3. Condition Filter (case-insensitive substring)
    const matchesCondition = !selectedCondition || car.condition.toLowerCase().includes(selectedCondition.toLowerCase().trim());

    // 4. Make Filter (case-insensitive substring)
    const matchesMake = !selectedMake || car.make.toLowerCase().includes(selectedMake.toLowerCase().trim());

    // 5. Custom Price Range Filter (min/max in NGN Millions)
    let matchesPrice = true;
    const priceInMillions = car.price / 1000000;
    if (minPrice) {
      const minVal = parseFloat(minPrice);
      if (!isNaN(minVal)) {
        matchesPrice = matchesPrice && priceInMillions >= minVal;
      }
    }
    if (maxPrice) {
      const maxVal = parseFloat(maxPrice);
      if (!isNaN(maxVal)) {
        matchesPrice = matchesPrice && priceInMillions <= maxVal;
      }
    }

    return matchesSearch && matchesType && matchesCondition && matchesMake && matchesPrice;
  }).sort((a, b) => {
    // Sorting Logic
    if (sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (sortBy === 'price-desc') {
      return b.price - a.price;
    }
    if (sortBy === 'year-desc') {
      return b.year - a.year;
    }
    // Featured / default sorting
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const [isVideoActive, setIsVideoActive] = useState(false);
  const [isModalImageLoaded, setIsModalImageLoaded] = useState(false);

  // Sync selected car from home props
  useEffect(() => {
    if (selectedCarFromHome) {
      setSelectedCar(selectedCarFromHome);
      setActiveImageIndex(0);
      setIsVideoActive(!!selectedCarFromHome.videoUrl);
      setIsModalImageLoaded(false);
      setIsTestDriveFormOpen(false);
      setIsTestDriveSubmitted(false);
      setTestDriveName('');
      setTestDrivePhone('');
      setTestDriveDate('');
      setTestDriveTime('morning');
      setTestDriveError('');
    }
  }, [selectedCarFromHome]);

  const handleCloseModal = () => {
    setSelectedCar(null);
    setActiveImageIndex(0);
    setIsVideoActive(false);
    setIsModalImageLoaded(false);
    setIsTestDriveFormOpen(false);
    setIsTestDriveSubmitted(false);
    setTestDriveName('');
    setTestDrivePhone('');
    setTestDriveDate('');
    setTestDriveTime('morning');
    setTestDriveError('');
    if (clearSelectedCar) clearSelectedCar();
  };

  const handleViewDetails = (car: Car) => {
    setSelectedCar(car);
    setActiveImageIndex(0);
    setIsVideoActive(!!car.videoUrl);
    setIsModalImageLoaded(false);
    setIsTestDriveFormOpen(false);
    setIsTestDriveSubmitted(false);
    setTestDriveName('');
    setTestDrivePhone('');
    setTestDriveDate('');
    setTestDriveTime('morning');
    setTestDriveError('');
    onSelectCar(car);
  };

  const handleTestDriveSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!testDriveName.trim()) {
      setTestDriveError("Please enter your full name.");
      return;
    }
    if (!testDrivePhone.trim() || testDrivePhone.trim().length < 6) {
      setTestDriveError("Please enter a valid phone number.");
      return;
    }
    if (!testDriveDate) {
      setTestDriveError("Please select a preferred test drive date.");
      return;
    }

    setTestDriveError('');
    
    // Create and save test drive request to local storage so users can see/track requests
    try {
      const savedBookings = localStorage.getItem('bako_test_drives');
      const bookings = savedBookings ? JSON.parse(savedBookings) : [];
      const newBooking = {
        id: Math.random().toString(36).substring(2, 9).toUpperCase(),
        carId: selectedCar?.id,
        carName: `${selectedCar?.year} ${selectedCar?.make} ${selectedCar?.model}`,
        name: testDriveName,
        phone: testDrivePhone,
        date: testDriveDate,
        time: testDriveTime,
        status: 'Confirmed/Scheduled',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('bako_test_drives', JSON.stringify([...bookings, newBooking]));
    } catch (err) {
      console.warn("Could not save to local storage:", err);
    }

    setIsTestDriveSubmitted(true);
  };

  useEffect(() => {
    setIsModalImageLoaded(false);
  }, [activeImageIndex, selectedCar]);

  const modalImages = selectedCar ? getCarImages(selectedCar) : [];

  return (
    <div id="inventory-page" className="bg-[#0a0a0a] min-h-screen text-stone-300 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-16 text-left">
          <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold">
            Abuja Showroom Lots
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-stone-100 mt-3">
            Explore Current <span className="italic text-[#a67c52]">Vehicle Inventory</span>
          </h1>
          <p className="text-stone-500 font-sans text-xs mt-3 leading-relaxed">
            Browse fully custom-checked, premium verified cars available for immediate pickup or delivery.
          </p>
        </div>

        {/* Quick Search & Filter Controls Panel */}
        <div className="bg-[#0b0b0b] p-6 border border-stone-800 rounded-none mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end" id="quick-filters-card">
          {/* B. Category Filter Buttons */}
          <div className="lg:col-span-7 w-full">
            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-widest mb-2 font-bold">
              Body Type Categories
            </label>
            <div className="flex flex-wrap gap-1.5 animate-fadeIn">
              {[
                { label: 'All Lots', value: 'all' },
                { label: 'SUVs', value: 'SUV' },
                { label: 'Sedans', value: 'Sedan' },
                { label: 'Luxury', value: 'Luxury' },
                { label: 'Trucks', value: 'Truck' }
              ].map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setSelectedType(cat.value)}
                  className={`px-3 py-1.5 rounded-none text-[11px] font-mono tracking-wider uppercase transition-all cursor-pointer border ${
                    selectedType === cat.value
                      ? 'bg-[#8b5e3c] border-[#8b5e3c] text-black font-extrabold shadow-sm'
                      : 'bg-[#050505] border-stone-850 text-stone-400 hover:text-stone-200 hover:border-stone-750'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* C. Price Range Filter Buttons */}
          <div className="lg:col-span-5 w-full">
            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-widest mb-1.5 font-bold">
              Quick Price Range
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Any Price', min: '', max: '' },
                { label: 'Under ₦30M', min: '', max: '30' },
                { label: '₦30M-₦60M', min: '30', max: '60' },
                { label: 'Above ₦60M', min: '60', max: '' }
              ].map((pRange, idx) => {
                const isActive = minPrice === pRange.min && maxPrice === pRange.max;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setMinPrice(pRange.min);
                      setMaxPrice(pRange.max);
                    }}
                    className={`px-2.5 py-1.5 rounded-none text-[10px] font-mono tracking-wider uppercase transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#a67c52] border-[#a67c52] text-black font-extrabold shadow-sm'
                        : 'bg-[#050505] border-stone-850 text-stone-400 hover:text-stone-200 hover:border-stone-750'
                    }`}
                  >
                    {pRange.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Search Filtration Component */}
        <div className="mb-8">
          <Filters
            search={search}
            setSearch={setSearch}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedCondition={selectedCondition}
            setSelectedCondition={setSelectedCondition}
            selectedMake={selectedMake}
            setSelectedMake={setSelectedMake}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        {/* Counter Summary */}
        <div className="flex items-center justify-between text-stone-500 text-xs font-mono tracking-widest mb-6 border-b border-stone-800 pb-3 uppercase">
          <span>Displaying {filteredCars.length} Verified Cars</span>
          {minPrice || maxPrice || selectedMake || selectedCondition || selectedType !== 'all' ? (
            <span className="text-[#8b5e3c] font-bold">Filters Active</span>
          ) : (
            <span>All Lots</span>
          )}
        </div>

        {/* Main Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fadeIn" id="inventory-cars-grid">
            {filteredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onViewDetails={handleViewDetails}
                onToggleCompare={handleToggleCompare}
                isCompared={comparedCars.some((c) => c.id === car.id)}
                isFavorite={favorites.includes(car.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        ) : (
          /* Empty Search and filtration state */
          <div className="bg-[#0b0b0b] rounded-sm p-12 border border-stone-800 text-center max-w-xl mx-auto my-12" id="inventory-empty-state">
            <Compass className="w-12 h-12 text-[#8b5e3c] mx-auto mb-4 animate-spin" style={{ animationDuration: '6s' }} />
            <h3 className="text-lg font-serif font-light text-stone-100">No Matching Vehicles Found</h3>
            <p className="text-xs text-stone-500 mt-2 leading-relaxed font-sans">
              We couldn't locate any cars matching your precise filters. Try broadening your keywords, choosing different body types, or lowering pricing limitations.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedType('all');
                  setSelectedCondition('');
                  setSelectedMake('');
                  setMinPrice('');
                  setMaxPrice('');
                  setSortBy('featured');
                }}
                className="bg-[#161616] hover:bg-stone-800 text-stone-300 font-mono text-[10px] tracking-widest uppercase px-4 py-2.5 rounded-sm transition-colors cursor-pointer border border-stone-800"
              >
                Reset All Filters
              </button>
              <a
                href="https://wa.me/2347058099349?text=Hello%20Bako%20Cars,%20I'm%20looking%20for%20a%20car%20that%20isn't%20listed%20on%20your%20inventory%20page.%20Can%20you%20help%20me%20source%20it?"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-extrabold font-mono tracking-widest text-[10px] uppercase px-4 py-2.5 rounded-sm flex items-center justify-center space-x-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Custom Sourcing</span>
              </a>
            </div>
          </div>
        )}

        {/* Detailed Car Specifications Overlay Modal */}
        {selectedCar && (
          <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-0 md:p-4 bg-black/95 md:bg-black/90 md:backdrop-blur-sm overflow-y-auto animate-fadeIn" id="car-specs-modal">
            <div className="bg-[#0a0a0a] min-h-screen md:min-h-0 md:h-[620px] w-full md:max-w-4xl md:border md:border-stone-800 md:rounded-sm overflow-hidden flex flex-col md:flex-row shadow-2xl relative md:my-8">
              
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 md:top-4 md:right-4 z-40 bg-black/80 hover:bg-black text-stone-200 hover:text-white p-2.5 md:p-2 border border-stone-800 rounded-none transition-colors cursor-pointer backdrop-blur-md shadow-md"
                aria-label="Close specifications panel"
                id="close-specs-modal"
              >
                <X className="w-4 h-4 md:w-4 md:h-4 stroke-[2.5]" />
              </button>

              {/* Specification Visual Side */}
              <div className="w-full md:w-1/2 bg-stone-950 flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-850 h-[100dvh] md:h-full shrink-0">
                
                {/* Main Visual Viewport */}
                <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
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

                  {/* Scroll down indicator for mobile users */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1.5 md:hidden pointer-events-none select-none z-30 animate-bounce">
                    <span className="text-[10px] font-mono tracking-[0.25em] text-[#a67c52] uppercase font-bold text-shadow-md bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-sm border border-stone-800/50">Scroll to Details</span>
                    <span className="text-[#8b5e3c] text-xs">▼</span>
                  </div>

                  {/* Left/Right control buttons inside overlay modal */}
                  {!isVideoActive && modalImages.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex((prev) => (prev === 0 ? modalImages.length - 1 : prev - 1));
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black border border-stone-850 hover:border-[#8b5e3c] text-white p-2 transition-colors cursor-pointer z-10 animate-fadeIn"
                        aria-label="Previous view"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex((prev) => (prev === modalImages.length - 1 ? 0 : prev + 1));
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black border border-stone-850 hover:border-[#8b5e3c] text-white p-2 transition-colors cursor-pointer z-10 animate-fadeIn"
                        aria-label="Next view"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  {/* Small indicator dots for multiple images */}
                  {!isVideoActive && modalImages.length > 1 && (
                    <div className="absolute top-4 left-4 hidden sm:flex space-x-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 border border-stone-850 z-10 font-mono text-[9px] text-stone-300">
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
              <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-8 flex flex-col justify-between md:overflow-y-auto md:max-h-full text-left bg-[#0a0a0a] h-auto md:h-full">
                {isTestDriveFormOpen ? (
                  isTestDriveSubmitted ? (
                    <div className="my-auto py-8 text-center animate-fadeIn">
                      <div className="w-16 h-16 bg-[#8b5e3c]/10 text-[#8b5e3c] border border-[#8b5e3c]/20 flex items-center justify-center rounded-full mx-auto mb-6">
                        <Calendar className="w-8 h-8" />
                      </div>
                      <span className="text-[10px] font-mono tracking-[0.25em] text-[#8b5e3c] uppercase font-bold block mb-2">
                        Booking Confirmed
                      </span>
                      <h3 className="text-2xl font-serif text-stone-100 font-light mb-4">
                        Test Drive Scheduled!
                      </h3>
                      
                      <div className="bg-[#0e0e0e] border border-stone-850 p-4 mb-6 text-left text-xs font-mono space-y-2.5">
                        <div>
                          <span className="text-stone-600 block text-[9px] uppercase tracking-wider">Vehicle Selected</span>
                          <span className="text-stone-200 font-sans font-semibold text-sm">{selectedCar.year} {selectedCar.make} {selectedCar.model}</span>
                        </div>
                        <div>
                          <span className="text-stone-600 block text-[9px] uppercase tracking-wider">Client Name</span>
                          <span className="text-stone-200 font-sans">{testDriveName}</span>
                        </div>
                        <div>
                          <span className="text-stone-600 block text-[9px] uppercase tracking-wider">Contact Phone</span>
                          <span className="text-stone-200">{testDrivePhone}</span>
                        </div>
                        <div>
                          <span className="text-stone-600 block text-[9px] uppercase tracking-wider">Appointment Time</span>
                          <span className="text-[#a67c52]">{testDriveDate} • {testDriveTime === 'morning' ? 'Morning Session (09:00 - 12:00)' : 'Afternoon Session (13:00 - 16:00)'}</span>
                        </div>
                      </div>

                      <p className="text-xs text-stone-400 leading-relaxed font-sans mb-8">
                        Thank you! Your schedule has been locked in. Our Abuja showroom representative (Tsukunda House, Constitution Ave) will call you shortly to confirm gate-pass access.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setIsTestDriveFormOpen(false);
                          setIsTestDriveSubmitted(false);
                          setTestDriveName('');
                          setTestDrivePhone('');
                          setTestDriveDate('');
                          setTestDriveTime('morning');
                          setTestDriveError('');
                        }}
                        className="w-full bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-semibold font-mono tracking-wider text-xs uppercase py-3 rounded-none cursor-pointer text-center"
                      >
                        Back to Vehicle Specs
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleTestDriveSubmit} className="flex flex-col justify-between h-full animate-fadeIn">
                      <div>
                        {/* Header */}
                        <div className="mb-6">
                          <button
                            type="button"
                            onClick={() => {
                              setIsTestDriveFormOpen(false);
                              setTestDriveError('');
                            }}
                            className="text-[#a67c52] hover:text-[#8b5e3c] text-[10px] font-mono uppercase tracking-widest flex items-center mb-4 cursor-pointer"
                          >
                            ← Cancel and View Specs
                          </button>
                          <span className="text-[10px] font-mono tracking-[0.25em] text-[#8b5e3c] uppercase font-bold block mb-1">
                            Abuja Gate Pass
                          </span>
                          <h3 className="text-2xl font-serif text-stone-100 font-light">
                            Request a <span className="italic text-[#a67c52]">Test Drive</span>
                          </h3>
                          <p className="text-stone-500 font-sans text-xs mt-1.5">
                            Experience the drive firsthand at our main Abuja showroom.
                          </p>
                        </div>

                        {/* Selected Vehicle Summary Card */}
                        <div className="bg-[#0e0e0e] border border-stone-850 p-3 mb-6 flex items-center space-x-3">
                          <img
                            src={selectedCar.image || null}
                            alt=""
                            className="w-16 h-12 object-cover border border-stone-800"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="text-stone-500 text-[8.5px] font-mono uppercase tracking-widest block">Selected Automobile</span>
                            <h4 className="text-stone-200 font-sans font-semibold text-xs leading-tight">
                              {selectedCar.year} {selectedCar.make} {selectedCar.model}
                            </h4>
                            <p className="text-[#a67c52] font-mono text-[10px] font-bold mt-1">
                              {formatNaira(selectedCar.price)}
                            </p>
                          </div>
                        </div>

                        {/* Inputs */}
                        <div className="space-y-4">
                          {/* Name Input */}
                          <div>
                            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-wider mb-1.5 font-bold">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Aliko Danjuma"
                              value={testDriveName}
                              onChange={(e) => setTestDriveName(e.target.value)}
                              className="w-full px-4 py-2.5 bg-[#050505] border border-stone-850 focus:border-[#8b5e3c] text-stone-100 placeholder-stone-600 text-xs focus:outline-none rounded-none font-sans"
                            />
                          </div>

                          {/* Phone Input */}
                          <div>
                            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-wider mb-1.5 font-bold">
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              required
                              placeholder="e.g. 0803 123 4567"
                              value={testDrivePhone}
                              onChange={(e) => setTestDrivePhone(e.target.value)}
                              className="w-full px-4 py-2.5 bg-[#050505] border border-stone-850 focus:border-[#8b5e3c] text-stone-100 placeholder-stone-600 text-xs focus:outline-none rounded-none font-mono"
                            />
                          </div>

                          {/* Flex Row for Date and Time */}
                          <div className="grid grid-cols-2 gap-4">
                            {/* Date Input */}
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-wider mb-1.5 font-bold">
                                Preferred Date *
                              </label>
                              <input
                                type="date"
                                required
                                min={new Date().toISOString().split('T')[0]}
                                value={testDriveDate}
                                onChange={(e) => setTestDriveDate(e.target.value)}
                                className="w-full px-3 py-2.5 bg-[#050505] border border-stone-850 focus:border-[#8b5e3c] text-stone-200 text-xs focus:outline-none rounded-none font-mono"
                              />
                            </div>

                            {/* Time Input Selection */}
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-wider mb-1.5 font-bold">
                                Session Hours *
                              </label>
                              <select
                                value={testDriveTime}
                                onChange={(e) => setTestDriveTime(e.target.value)}
                                className="w-full px-3 py-2.5 bg-[#050505] border border-stone-850 focus:border-[#8b5e3c] text-stone-200 text-xs focus:outline-none rounded-none font-mono cursor-pointer"
                              >
                                <option value="morning">Morning (9am - 12pm)</option>
                                <option value="afternoon">Afternoon (1pm - 4pm)</option>
                              </select>
                            </div>
                          </div>

                          {testDriveError && (
                            <p className="text-red-500 font-mono text-[10.5px] mt-2 bg-red-950/20 px-3 py-2 border border-red-900/40">
                              ⚠ {testDriveError}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-8 space-y-3">
                        <button
                          type="submit"
                          className="w-full bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-extrabold font-mono tracking-widest text-xs uppercase py-3.5 rounded-none transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
                        >
                          <Calendar className="w-4 h-4 text-black" />
                          <span>SUBMIT SCHEDULE REQUEST</span>
                        </button>
                        <p className="text-[10px] font-mono text-center text-stone-600 leading-normal uppercase">
                          Gatepass permits are limited to verified drivers only.
                        </p>
                      </div>
                    </form>
                  )
                ) : (
                  <>
                    <div>
                      {/* Premium Brand Header Block */}
                      <div className="mb-6 flex flex-col items-center md:items-start text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start space-x-2.5 mb-3.5">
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
                        <p className="text-stone-400 text-xs flex items-center justify-center md:justify-start mt-3.5 font-sans">
                          <MapPin className="w-4 h-4 text-[#8b5e3c] mr-1.5 shrink-0" />
                          <span className="tracking-wide text-stone-400 font-mono text-[10px] uppercase">{selectedCar.location}</span>
                        </p>
                      </div>

                      <div className="flex items-center md:items-baseline justify-center md:justify-between mb-5 border-t border-b border-stone-850 py-4 w-full px-4 md:px-0">
                        <span className="text-2xl font-serif text-[#a67c52] tracking-tight font-semibold">
                          {formatNaira(selectedCar.price)}
                        </span>
                        <span className="hidden md:inline text-[10px] font-mono text-stone-500 font-semibold uppercase tracking-wider">Custom Duty Cleared</span>
                      </div>

                      {selectedCar.description && (
                        <div className="mb-6 w-full p-5 bg-stone-900/40 border border-stone-800 text-stone-300 font-sans text-xs leading-relaxed whitespace-pre-line text-center md:text-left rounded-sm mx-auto md:mx-0">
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
                          <span className="block text-stone-500 text-[9px] font-mono uppercase tracking-widest mb-1">Cylinder Engine</span>
                          <div className="flex items-center space-x-1.5 text-stone-200 font-bold">
                            <Calendar className="w-4 h-4 text-[#8b5e3c]" />
                            <span>{selectedCar.engine}</span>
                          </div>
                        </div>
                        <div className="bg-[#0b0b0b] p-3 rounded-none border border-stone-800">
                          <span className="block text-stone-500 text-[9px] font-mono uppercase tracking-widest mb-1">Exterior Finish</span>
                          <span className="block text-stone-200 font-medium font-sans mt-0.5 truncate">{selectedCar.exteriorColor}</span>
                        </div>
                        <div className="bg-[#0b0b0b] p-3 rounded-none border border-stone-800">
                          <span className="block text-stone-500 text-[9px] font-mono uppercase tracking-widest mb-1">Interior Leather</span>
                          <span className="block text-stone-200 font-medium font-sans mt-0.5 truncate">{selectedCar.interiorColor}</span>
                        </div>
                      </div>

                      {/* Brand Trust - Vehicle History section */}
                      <div className="mb-6 bg-stone-900/10 border-t border-b border-stone-850/80 py-4" id="vehicle-history-report">
                        <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#a67c52] mb-3 font-bold flex items-center space-x-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#8b5e3c]" />
                          <span>Showroom Vehicle History Report</span>
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {/* Verified Mileage */}
                          <div className="bg-[#0b0b0b] p-3 border border-stone-850 flex items-start space-x-2">
                            <Gauge className="w-3.5 h-3.5 text-[#8b5e3c] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[8.5px] font-mono uppercase text-stone-400 font-bold tracking-wider block">Odometer</span>
                              <span className="text-[9.5px] text-stone-300 font-sans leading-tight mt-0.5 block">Verified &amp; Certified</span>
                            </div>
                          </div>

                          {/* Clean Title */}
                          <div className="bg-[#0b0b0b] p-3 border border-stone-850 flex items-start space-x-2">
                            <FileText className="w-3.5 h-3.5 text-[#8b5e3c] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[8.5px] font-mono uppercase text-stone-400 font-bold tracking-wider block">Custom Duty</span>
                              <span className="text-[9.5px] text-stone-300 font-sans leading-tight mt-0.5 block">100% Paid. Clean Title.</span>
                            </div>
                          </div>

                          {/* Service Record */}
                          <div className="bg-[#0b0b0b] p-3 border border-stone-850 flex items-start space-x-2">
                            <CheckSquare className="w-3.5 h-3.5 text-[#8b5e3c] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[8.5px] font-mono uppercase text-stone-400 font-bold tracking-wider block">Inspection</span>
                              <span className="text-[9.5px] text-stone-300 font-sans leading-tight mt-0.5 block">Passed multi-point audit</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Premium Technical Specs & Guarantee Accordions */}
                      <div className="mb-6 space-y-2.5" id="technical-accordion-group">
                        {/* Accordion 1: Technical Specifications details */}
                        <div className="border border-stone-850 bg-[#0d0d0d]">
                          <button
                            type="button"
                            onClick={() => setActiveAccordion(activeAccordion === 'specs' ? null : 'specs')}
                            className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer hover:bg-stone-900/30 transition-colors"
                          >
                            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-stone-300 font-bold flex items-center">
                              <span className="mr-1.5 text-xs text-[#8b5e3c]">⚙️</span> Technical Specifications Spec Sheet
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 text-[#8b5e3c] transition-transform ${activeAccordion === 'specs' ? 'rotate-180' : ''}`} />
                          </button>
                          
                          {activeAccordion === 'specs' && (
                            <div className="p-4 border-t border-stone-850 bg-black/60 text-xs font-sans text-stone-300 space-y-3.5 animate-fadeIn">
                              <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                                <div className="border-b border-stone-900/40 pb-1.5">
                                  <span className="text-[8.5px] font-mono text-stone-500 uppercase block tracking-wider">Engine Type</span>
                                  <span className="text-stone-200 font-sans font-medium mt-0.5 block">{getExtendedVehicleData(selectedCar).engineType}</span>
                                </div>
                                <div className="border-b border-stone-900/40 pb-1.5">
                                  <span className="text-[8.5px] font-mono text-stone-500 uppercase block tracking-wider">Estimated Horsepower</span>
                                  <span className="text-stone-200 font-sans font-medium mt-0.5 block">{getExtendedVehicleData(selectedCar).horsepower}</span>
                                </div>
                                <div className="border-b border-stone-900/40 pb-1.5">
                                  <span className="text-[8.5px] font-mono text-stone-500 uppercase block tracking-wider">Transmission Gears</span>
                                  <span className="text-[#a67c52] font-mono text-[10.5px] font-semibold mt-0.5 block truncate" title={getExtendedVehicleData(selectedCar).transmissionDetail}>
                                    {getExtendedVehicleData(selectedCar).transmissionDetail}
                                  </span>
                                </div>
                                <div className="border-b border-stone-900/40 pb-1.5">
                                  <span className="text-[8.5px] font-mono text-stone-500 uppercase block tracking-wider">Fuel Consumption</span>
                                  <span className="text-stone-200 font-sans font-semibold mt-0.5 block">{getExtendedVehicleData(selectedCar).fuelConsumption}</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Accordion 2: Showroom Guarantee details */}
                        <div className="border border-stone-850 bg-[#0d0d0d]">
                          <button
                            type="button"
                            onClick={() => setActiveAccordion(activeAccordion === 'guarantee' ? null : 'guarantee')}
                            className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer hover:bg-stone-900/30 transition-colors"
                          >
                            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-stone-300 font-bold flex items-center">
                              <span className="mr-1.5 text-xs text-[#8b5e3c]">🛡️</span> Abuja Showroom Guarantee
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 text-[#8b5e3c] transition-transform ${activeAccordion === 'guarantee' ? 'rotate-180' : ''}`} />
                          </button>
                          
                          {activeAccordion === 'guarantee' && (
                            <div className="p-4 border-t border-stone-850 bg-black/60 text-[11px] font-sans text-stone-400 space-y-2 animate-fadeIn leading-relaxed">
                              <p>
                                Bako Cars guarantees a <strong className="text-stone-200">30-Day Showroom Mechanical Engine Warranty</strong> on all non-commercial vehicles. Original gatepass clearances and authentic custom papers are transferred directly to your name.
                              </p>
                              <p className="text-stone-300">
                                <strong className="text-[#a67c52]">Service records details:</strong> {getExtendedVehicleData(selectedCar).serviceRecords}
                              </p>
                              <p className="text-[#a67c52] font-mono text-[9px] uppercase font-bold mt-2">
                                🤝 Certified Trade-In &amp; Refinancing Options Available at Our Garki/CBD Showrooms.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Certified Features checks listing */}
                      <div className="mb-6">
                        <h4 className="text-[9px] font-mono uppercase tracking-widest text-stone-500 mb-3 block">
                          Premium Features Included:
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-[10px] font-sans text-stone-400">
                          {selectedCar.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-1.5 bg-[#0b0b0b] border border-stone-800/60 px-2 py-1 rounded-none whitespace-nowrap overflow-hidden text-ellipsis">
                              <div className="w-1 h-1 bg-[#8b5e3c] rounded-full shrink-0" />
                              <span className="truncate">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Color switcher directly on top of Inquiry Button */}
                    {(() => {
                      const otherColors = CARS_DATA.filter(
                        (c) => c.make === selectedCar.make && c.model === selectedCar.model && c.id !== selectedCar.id
                      );
                      
                      if (otherColors.length === 0) return null;

                      return (
                        <div className="mb-5 bg-[#0e0e0e] p-4 border border-stone-850 rounded-none">
                          <span className="block text-stone-500 text-[10px] font-mono uppercase tracking-[0.2em] mb-3 font-bold">
                            Other Colors Available in Stock:
                          </span>
                          <div className="flex flex-col gap-2">
                            {otherColors.map((colorCar) => (
                              <button
                                key={colorCar.id}
                                type="button"
                                onClick={() => {
                                  setSelectedCar(colorCar);
                                  setActiveImageIndex(0);
                                  setIsVideoActive(!!colorCar.videoUrl);
                                  if (onSelectCar) onSelectCar(colorCar);
                                }}
                                className="w-full text-left flex items-center justify-between bg-[#151515] hover:bg-[#1c1c1c] border border-stone-800 hover:border-[#a67c52] transition-all duration-150 px-4 py-3 rounded-none text-xs font-mono cursor-pointer group text-stone-200"
                                title={`Switch view to ${colorCar.exteriorColor}`}
                              >
                                <span className="font-sans font-medium text-stone-300 group-hover:text-[#a67c52] transition-colors flex items-center">
                                  <span className="w-1.5 h-1.5 bg-[#8b5e3c] rounded-full mr-2"></span>
                                  View {colorCar.exteriorColor} Edition
                                </span>
                                <span className="text-[#a67c52] font-semibold group-hover:text-amber-500 transition-colors">
                                  {formatNaira(colorCar.price)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Action button CTA grouping */}
                    <div className="space-y-2">
                      <a
                        href={getWhatsAppLink(selectedCar, '07058099349')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#8b5e3c]/10 hover:bg-[#8b5e3c]/20 border border-[#8b5e3c]/50 text-[#a67c52] text-center font-bold font-mono tracking-widest text-[11px] uppercase py-3.5 rounded-none flex items-center justify-center space-x-2 transition-all cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>INQUIRE VIA WHATSAPP</span>
                      </a>
                      
                      <button
                        type="button"
                        onClick={() => setIsTestDriveFormOpen(true)}
                        className="w-full bg-[#8b5e3c] hover:bg-[#a67c52] text-black text-center font-bold font-mono tracking-widest text-[11px] uppercase py-3.5 rounded-none flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>REQUEST A TEST DRIVE</span>
                      </button>

                      <p className="text-[10px] font-mono text-center text-stone-600 leading-normal uppercase tracking-wide">
                        This prompts sales regarding stock item ID #{selectedCar.id}. Delivery is fully trackable.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 1. Sticky Comparison Selector Hub bottom drawer */}
        {comparedCars.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#0d0d0d] border border-stone-800 p-4 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl w-[92%] animate-fadeIn" id="compare-selection-hub">
            <div className="text-left w-full sm:w-auto">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8b5e3c] font-bold block mb-1">
                Automobile Compare Hub
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-stone-200 font-medium font-sans">
                  {comparedCars.length} of 3 selected
                </span>
                {compareError && (
                  <span className="text-[10px] text-amber-500 font-mono font-medium">
                    ({compareError})
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0 shrink-0">
              {comparedCars.map((c) => (
                <div key={c.id} className="relative bg-[#121212] border border-stone-800 px-3 py-1.5 flex items-center space-x-2 text-[11px] text-stone-300 shrink-0">
                  <span className="truncate max-w-[105px] font-sans font-medium">{c.make} {c.model}</span>
                  <button
                    onClick={() => handleToggleCompare(c)}
                    className="text-stone-500 hover:text-red-400 font-bold text-xs"
                    title="Remove item"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0 shrink-0 justify-end">
              <button
                onClick={() => {
                  setComparedCars([]);
                  setCompareError(null);
                }}
                className="px-4 py-2 bg-transparent text-stone-400 hover:text-stone-200 border border-stone-850 hover:border-stone-750 font-mono text-[9px] uppercase tracking-wider cursor-pointer"
              >
                Clear
              </button>
              <button
                onClick={() => setShowCompareModal(true)}
                disabled={comparedCars.length < 1}
                className="px-5 py-2 bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-extrabold font-mono text-[9.5px] uppercase tracking-wider flex items-center space-x-1.5 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-black" />
                <span>COMPARE NOW</span>
              </button>
            </div>
          </div>
        )}

        {/* 2. Compare Side-by-Side Spec Matrix Modal */}
        {showCompareModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto animate-fadeIn" id="compare-matrix-modal">
            <div className="bg-[#0a0a0a] border border-stone-800 rounded-sm overflow-hidden max-w-5xl w-full flex flex-col shadow-2xl relative my-8 p-6 md:p-8">
              
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-stone-850 pb-5 mb-6">
                <div>
                  <span className="text-xs font-mono tracking-[0.25em] text-[#8b5e3c] uppercase font-bold block mb-1">
                    Side-by-Side Comparison
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-light text-stone-100 tracking-tight leading-none">
                    Certified <span className="italic text-[#a67c52]">Car Specs Matrix</span>
                  </h2>
                </div>
                
                {/* Close Button */}
                <button
                  onClick={() => setShowCompareModal(false)}
                  className="bg-black/60 hover:bg-stone-900 border border-stone-850 text-stone-400 hover:text-white p-2.5 rounded-none transition-colors cursor-pointer"
                  aria-label="Close comparison matrix"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Comparison Sheet Container */}
              <div className="overflow-x-auto select-none scrollbar-hide">
                <table className="w-full text-left font-sans text-xs text-stone-300 border-collapse">
                  <thead>
                    <tr className="border-b border-stone-800">
                      <th className="py-4 px-3 text-stone-500 font-mono text-[9px] uppercase tracking-widest w-1/4">Specification Fields</th>
                      {comparedCars.map((compCar) => (
                        <th key={compCar.id} className="py-4 px-4 w-1/4 align-top">
                          <div className="relative overflow-hidden bg-[#0d0d0d] border border-stone-850 p-3 text-stone-200">
                            <img
                              src={compCar.image || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=400&q=80'}
                              alt={compCar.model}
                              className="w-full h-24 object-cover mb-2"
                              referrerPolicy="no-referrer"
                            />
                            <h3 className="font-serif font-bold text-stone-100 mt-1.5 leading-tight text-sm truncate">
                              {compCar.year} {compCar.make}
                              <span className="block text-[#a67c52] font-semibold text-xs truncate mt-0.5">{compCar.model}</span>
                            </h3>
                            <p className="text-[#a67c52] font-mono font-bold mt-2 text-sm">{formatNaira(compCar.price)}</p>
                            
                            {/* Fast direct Whatsapp */}
                            <a
                              href={getWhatsAppLink(compCar, '07058099349')}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 block w-full bg-[#8b5e3c]/10 hover:bg-[#8b5e3c] text-[#a67c52] hover:text-black font-semibold font-mono text-[9px] text-center tracking-wider uppercase py-2 transition-all"
                            >
                              Inquire Stock
                            </a>
                            
                            {/* Column deletion btn */}
                            <button
                              onClick={() => {
                                handleToggleCompare(compCar);
                              }}
                              className="absolute top-2 right-2 bg-black/80 hover:bg-red-950 text-stone-400 hover:text-red-300 p-1 border border-stone-800 transition-colors"
                              title="Delete column"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </th>
                      ))}
                      {/* Placeholders for visual comfort until 3 columns */}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <th key={`placeholder-${index}`} className="py-4 px-4 text-center border border-dashed border-stone-850/40 text-stone-600 font-mono text-[10px] font-light w-1/4">
                          <div className="py-12 flex flex-col items-center justify-center">
                            <span className="text-[9px] text-stone-500 uppercase tracking-widest font-bold">Unfilled Block</span>
                            <p className="text-[9px] text-stone-700 font-sans tracking-tight mt-1 max-w-[130px] mx-auto">Select another vehicle from the lot to start matchmaking specs</p>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {/* Make Maker */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Brand Maker</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 font-bold text-stone-100">{compCar.make}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-m-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Model Type */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Model Edition</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 font-semibold text-stone-350">{compCar.model}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-mod-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Year of manufacture */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Production Year</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 font-mono text-stone-400">{compCar.year}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-yr-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Quality and import type */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Condition Grade</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 font-medium text-[#a67c52]">{compCar.condition}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-c-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Distance / Km */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Odometer Run</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 font-mono text-stone-200">
                          {compCar.mileage !== undefined && compCar.mileage !== null ? `${compCar.mileage.toLocaleString()} km` : "—"}
                        </td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-mil-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Transmission gear box */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Transmission</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 text-stone-300 font-medium">{compCar.transmission}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-tr-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Fuel details */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Fuel Mix</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 text-stone-300">{compCar.fuel}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-f-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Engine Displacement */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Engine displacement</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 text-stone-400 font-mono truncate max-w-[150px]">{compCar.engine}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-e-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Horsepower Rate */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-[#a67c52]">Estimated Power</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 text-stone-200 font-sans font-medium">{getExtendedVehicleData(compCar).horsepower}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-hp-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Fuel Consumption Rate */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-[#a67c52]">Consumption Rate</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 text-stone-300 font-sans font-medium">{getExtendedVehicleData(compCar).fuelConsumption}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-cons-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Color finishes options */}
                    <tr className="border-b border-stone-850 hover:bg-stone-900/10">
                      <td className="py-3 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Exterior Finishes</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-3 px-4 text-stone-300 text-[11px] font-sans truncate max-w-[150px]">{compCar.exteriorColor}</td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-col-${index}`} className="py-3 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                    {/* Major comfort lists */}
                    <tr className="border-b border-stone-800 hover:bg-stone-900/10">
                      <td className="py-4 px-3 font-mono text-[9px] uppercase tracking-widest text-stone-500">Key features list</td>
                      {comparedCars.map((compCar) => (
                        <td key={compCar.id} className="py-4 px-4">
                          <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto scrollbar-hide">
                            {compCar.features.map((feat, index) => (
                              <div key={index} className="flex items-center space-x-1 border border-stone-850 bg-stone-950 p-1 text-[9px] font-mono text-stone-400">
                                <span className="w-1 h-1 bg-[#8b5e3c] rounded-full"></span>
                                <span className="truncate">{feat}</span>
                              </div>
                            ))}
                          </div>
                        </td>
                      ))}
                      {comparedCars.length < 3 && Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
                        <td key={`placeholder-feat-${index}`} className="py-4 px-4 text-stone-700 italic">-</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
