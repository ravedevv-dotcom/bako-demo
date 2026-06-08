/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Truck, Clock, Handshake, Users, Milestone, MapPin, Sparkles } from 'lucide-react';
import { getGeneralWhatsAppLink, getAssetUrl } from './cars';

export default function About() {
  const stats = [
    { value: '250+', label: 'Cars Sold Nationwide' },
    { value: '100%', label: 'Verified Customs Clearing' },
    { value: '12+', label: 'Years Combined Auto Sourcing' },
    { value: '24h', label: 'Safety Transit Haulage' }
  ];

  const values = [
    {
      num: 'I',
      title: 'Structural Transparency',
      desc: 'We never mask scratch damages or hide odometer rollbacks. Every car is offered with structural verification, engine oil diagnostics, and transparent transmission audits.'
    },
    {
      num: 'II',
      title: 'Full Custom Duty Compliance',
      desc: 'We operate with full absolute compliance with Nigerian Customs (NCS). Every single car on our lot is fully duty-cleared and custom papers can be verified directly.'
    },
    {
      num: 'III',
      title: 'Nationwide Flatbed Guarantee',
      desc: 'We ship cars safely using enclosed or open specialized auto transit haulers from Abuja to any region of Nigeria (Lagos, south-east, south-south, far north).'
    },
    {
      num: 'IV',
      title: 'Direct Handshake Dealings',
      desc: 'No middleman "car-finder" markups. When you buy from Bako Cars, you deal directly with the inventory owners, giving you the best possible value in Nigeria.'
    }
  ];

  return (
    <div id="about-us-page" className="bg-[#0a0a0a] min-h-screen text-stone-300 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Banner header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold block mb-3">
            ABOUT BAKO CARS
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-light tracking-tight text-stone-100 mt-4 leading-tight">
            Honest Deals. Verified Cars. <br />
            <span className="italic text-[#a67c52]">Abuja’s Luxury Standard.</span>
          </h1>
          <p className="text-stone-500 font-sans text-xs mt-4 leading-relaxed max-w-2xl mx-auto font-light">
            Founded with a vision to clean up the grey practices in Nigeria’s car dealership market, Bako Cars has became Garki’s premier yard for premium Tokunbo SUVs, brand new utility vehicles, and verified daily-drivers.
          </p>
        </div>

        {/* Info Grid with beautiful design elements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-28">
          <div className="lg:col-span-6 space-y-8">
            <h2 className="text-2xl sm:text-4xl font-serif font-light tracking-tight text-stone-100 leading-tight">
              The Bako Cars <span className="italic text-[#a67c52]">Philosophy</span>
            </h2>
            <p className="text-stone-400 font-sans text-xs leading-relaxed font-light">
              Based in the heart of Garki, Abuja, behind Tsukunda House, Bako Cars started simple: provide verified machinery to high-end professionals and businesses looking for outstanding longevity.
            </p>
            <p className="text-stone-400 font-sans text-xs leading-relaxed font-light">
              We specialize in sourcing custom cleared Tokunbo (foreign-used) cars from the best auction houses in Florida, Texas, and Canada. Every vehicle undergoes a rigorous vetting process. If it doesn’t meet our strict guidelines, we won’t list it on our lot.
            </p>
            
            <div className="bg-[#050505] rounded-none p-6 border border-stone-900 flex items-start space-x-4">
              <MapPin className="w-4 h-4 text-[#8b5e3c] mt-0.5" />
              <div>
                <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-stone-200">Our Main Showroom Location</h4>
                <p className="text-stone-500 font-sans text-xs mt-2 leading-relaxed">
                  2FWF+FH2, Behind Tsukunda House, In, Abuja 900103, Federal Capital Territory, Abuja, Nigeria
                </p>
              </div>
            </div>
          </div>

          {/* Right Showcase image of a premium luxury vehicle interior */}
          <div className="lg:col-span-6 relative aspect-video lg:aspect-square rounded-none overflow-hidden shadow-2xl border border-stone-850 bg-stone-950">
            <img
              src={getAssetUrl('./assets/BAKO_CARS_LOGO.jpg')}
              alt="Bako Cars Logo"
              className="w-full h-full object-contain p-4 brightness-95"
              referrerPolicy="no-referrer"
            />
            {/* Gradient Mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white text-left">
              <div className="flex items-center space-x-2 text-[#8b5e3c] font-mono text-[10px] tracking-widest uppercase mb-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>PREMIUM QUALITY GUARANTEE</span>
              </div>
              <h3 className="text-md font-serif font-light leading-relaxed text-stone-200">
                Authentic luxury leather interiors, tested mechanical engines, custom-cleared papers.
              </h3>
            </div>
          </div>
        </div>

        {/* Premium Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-28" id="about-us-stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[#050505] p-8 rounded-none border border-stone-900 hover:border-[#8b5e3c]/20 transition-colors duration-300 text-center shadow-lg">
              <span className="block text-4xl font-serif font-light text-[#a67c52]">
                {stat.value}
              </span>
              <span className="block text-[9px] font-mono tracking-widest text-stone-500 mt-2.5 uppercase font-bold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Our values / Principles */}
        <div className="mb-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold block mb-3">
              OUR CORE SHOWYARD PRINCIPLES
            </span>
            <h2 className="text-3xl font-serif font-light text-stone-100 leading-tight">
              The Four Pillars of <br /><span className="italic text-[#a67c52]">Bako Cars</span>
            </h2>
            <p className="text-stone-500 font-sans text-xs mt-3 leading-relaxed">
              We operate with structural transparency, full custom duty compliance, and zero middleman markups.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {values.map((val, idx) => (
              <div key={idx} className="bg-[#050505] border border-stone-900 rounded-none p-8 flex space-x-6 items-start hover:border-[#8b5e3c]/20 transition-all duration-300">
                <div className="text-2xl font-serif font-light text-[#8b5e3c]/40 italic shrink-0 leading-none">
                  {val.num}
                </div>
                <div>
                  <h3 className="text-md font-serif font-light text-stone-100 mb-2 tracking-wide font-normal">{val.title}</h3>
                  <p className="text-stone-400 font-sans text-xs leading-relaxed font-light">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action direct imports */}
        <section className="bg-[#050505] rounded-none p-10 md:p-14 border border-stone-900 flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#8b5e3c] uppercase block mb-2">
              BESPOKE ORDERS
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-light text-stone-100 leading-tight">
              Need a Custom Automobile <span className="italic text-[#a67c52]">Imported?</span>
            </h3>
            <p className="text-stone-500 font-sans text-xs leading-relaxed mt-3 max-w-xl font-light">
              We orchestrate direct client importations under fully transparent cargo details and verified escrow paths. Define your specifications, and our international team will secure it.
            </p>
          </div>
          <a
            href={getGeneralWhatsAppLink('07058099349')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-bold font-mono tracking-widest text-[10px] uppercase py-4 px-8 rounded-none flex items-center justify-center space-x-2 transition-colors shrink-0 cursor-pointer w-full lg:w-auto text-center"
          >
            <span>Request Bespoke Import</span>
          </a>
        </section>

      </div>
    </div>
  );
}
