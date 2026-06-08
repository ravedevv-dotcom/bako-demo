/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Truck, MapPin, Award, ArrowRight, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { CARS_DATA, formatNaira, getGeneralWhatsAppLink, getAssetUrl } from './cars';
import CarCard from './CarCard';
import InstagramFeed from './InstagramFeed';
import { Car } from './types';
const heroImage = getAssetUrl('./bako_cars_hero_1780673568737.png');

interface HomeProps {
  setCurrentPage: (page: string) => void;
  onViewCarDetails: (car: Car) => void;
}

export default function Home({ setCurrentPage, onViewCarDetails }: HomeProps) {
  // Get up to 6 featured cars
  const featuredCars = CARS_DATA.filter((car) => car.isFeatured).slice(0, 6);

  const keyValueProps = [
    {
      num: '01',
      tag: 'RIGOROUS EVALUATION',
      title: 'Structural Integrity Audits',
      description: 'Every vehicle on our Abuja lot undergoes deep paint-meter screening, mechanical scans, and thorough customs validation before listing.'
    },
    {
      num: '02',
      tag: 'SECURED TRANSIT',
      title: 'Nationwide Single-Haul Flatbed',
      description: 'Whether you acquire from Lagos, Port Harcourt, Kano, or Enugu, we orchestrate safe, fully-insured delivery straight to your gate.'
    },
    {
      num: '03',
      tag: 'GENUINE VALUE',
      title: 'Abuja Direct-to-Client Parity',
      description: 'Zero auction proxy fees or hidden third-party broker percentages. We deliver premium, certified luxury machinery under transparent pricing.'
    }
  ];

  return (
    <div id="home-page" className="bg-[#0a0a0a] min-h-screen text-stone-200 overflow-hidden">
      
      {/* 1. Hero Showcase Section */}
      <header className="relative bg-[#050505] min-h-[85vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-800" id="hero-banner-section">
        {/* Background Showcase Video Loop */}
        <div className="absolute inset-0 z-0 opacity-30 brightness-[0.35]">
          <video
            src={getAssetUrl('./assets/GLC_43_FULL_VIDEO.mp4')}
            className="w-full h-full object-cover"
            autoPlay
            muted
            playsInline
            loop
          />
        </div>
        {/* Color overlay */}
        <div className="absolute inset-y-0 right-0 w-2/3 bg-gradient-to-l from-[#050505]/40 via-transparent to-[#050505] pointer-events-none z-0" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent pointer-events-none z-0" />

        {/* Hero Content Grid */}
        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Tagline */}
            <p className="text-[#8b5e3c] text-xs uppercase tracking-[0.3em] font-bold mb-3 italic">
              Verified Cars | Trusted Deals
            </p>

            {/* Headline */}
            <h1 className="text-5xl sm:text-7xl font-serif font-light leading-[1.1] text-stone-100 mb-6">
              Premium <br/>Automobiles <br/><span className="italic font-medium text-[#a67c52]">In Abuja.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-stone-300 font-sans font-light text-sm sm:text-base leading-relaxed max-w-sm mb-8">
              Welcome to <strong className="text-white font-medium">Bako Cars</strong>. We sell pristine SUVs, fully duty cleared sedans, and custom imports across all 36 states in Nigeria. 
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => setCurrentPage('inventory')}
                className="bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-bold uppercase px-8 py-3.5 rounded-sm flex items-center justify-center space-x-2 transition-all tracking-widest duration-300 transform hover:translate-y-[-1px] shadow-lg shadow-black/80 cursor-pointer text-xs"
                id="hero-explore-btn"
              >
                <span>Browse Current Inventory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={getGeneralWhatsAppLink('07058099349')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0f0f0f] hover:bg-[#1a1a1a] text-[#8b5e3c] border border-stone-800 font-semibold font-mono tracking-wider px-8 py-3.5 rounded-sm flex items-center justify-center space-x-2 transition-all tracking-widest duration-300 transform hover:translate-y-[-1px] text-xs uppercase"
                id="hero-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message Sales Desk</span>
              </a>
            </div>

            {/* Quick Micro detail list */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-stone-900 w-full max-w-lg font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
              <div>
                <span className="block text-xl font-serif font-light text-[#a67c52] tracking-normal lowercase italic mb-1">100%</span>
                VERIFIED HISTORY
              </div>
              <div>
                <span className="block text-xl font-serif font-light text-stone-100 tracking-normal lowercase italic mb-1">abuja</span>
                SHOWROOM LOT
              </div>
              <div>
                <span className="block text-xl font-serif font-light text-[#a67c52] tracking-normal lowercase italic mb-1">nigerian</span>
                DELIVERY FLOAT
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Key Value Propositions */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="value-props">
        <div className="text-center max-w-2xl mx-auto mb-20 animate-fadeIn">
          <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold">
            WHY BAKO CARS
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-stone-100 mt-4 leading-tight">
            Setting the Automotive <br /><span className="italic text-[#a67c52]">Standard in Nigeria</span>
          </h2>
          <p className="text-stone-500 font-sans text-xs mt-4 leading-relaxed max-w-md mx-auto">
            At Bako Cars, we eliminate middleman arbitrage. We acquire pristine vehicles, execute deep mechanical inspections, and manage legal papers securely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {keyValueProps.map((prop, idx) => (
            <div
              key={idx}
              className="group relative bg-[#050505] p-10 border border-stone-900 transition-all duration-550 hover:bg-[#070707]"
            >
              <div className="flex justify-between items-baseline mb-8">
                <span className="text-stone-600 font-mono text-[10px] tracking-[0.25em] uppercase font-bold">
                  {prop.tag}
                </span>
                <span className="text-5xl font-serif text-[#8b5e3c]/20 font-light italic">
                  {prop.num}
                </span>
              </div>
              <h3 className="text-lg font-serif font-light text-stone-100 mb-3 tracking-wide">
                {prop.title}
              </h3>
              <p className="text-stone-400 font-sans text-xs leading-relaxed font-light">
                {prop.description}
              </p>
              {/* Bottom design accent border */}
              <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#8b5e3c] transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Car Listings */}
      <section className="py-28 bg-[#050505] border-y border-stone-900 px-4 sm:px-6 lg:px-8" id="featured-listings">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16">
            <div>
              <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold">
                SHOWROOM SPOTLIGHT
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-stone-100 mt-3">
                Featured Verified <span className="italic text-[#a67c52]">Automobiles</span>
              </h2>
              <p className="text-stone-500 font-sans text-xs mt-3">
                Pristine hand-selected acquisitions ready for immediate Abuja pickup or nationwide flatbed delivery.
              </p>
            </div>
            
            <button
              onClick={() => setCurrentPage('inventory')}
              className="mt-6 sm:mt-0 inline-flex items-center space-x-2 text-[#8b5e3c] hover:text-[#a67c52] font-mono text-xs tracking-widest uppercase font-bold group cursor-pointer"
            >
              <span>View All Inventory</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} onViewDetails={onViewCarDetails} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Instagram Feed Section */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="instagram-feed-section">
        <InstagramFeed />
      </section>

      {/* 5. Direct Connect / Banner Section */}
      <section className="py-24 px-4 bg-[#050505] border-y border-stone-900 text-stone-300 relative">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-left max-w-xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#8b5e3c]">
              Abuja Show Yard Location
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-light tracking-tight text-stone-100 mt-3 leading-tight">
              Looking for a specific <br /><span className="italic text-[#a67c52]">luxury model?</span>
            </h2>
            <p className="text-stone-500 text-xs font-sans leading-relaxed mt-3">
              We scout and import bespoke vehicles from the USA, Germany, and Canada on client commission. Visit our showroom behind Tsukunda House, Garki, Abuja.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="mailto:rave.devv@gmail.com"
              className="bg-[#0c0c0c] hover:bg-[#121212] text-stone-300 font-mono text-[10px] tracking-widest uppercase py-4 px-8 rounded-none text-center transition-all cursor-pointer border border-stone-850"
            >
              Email Inquiries
            </a>
            <a
              href="tel:08167332017"
              className="bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-bold font-mono text-[10px] tracking-widest uppercase py-4 px-8 rounded-none flex items-center justify-center space-x-2 transition-all cursor-pointer text-center"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Showroom</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
