/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Car, Phone, MapPin, Instagram, Mail, MessageCircle, Heart, Star } from 'lucide-react';
import { getGeneralWhatsAppLink } from './cars';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'View Car Inventory', id: 'inventory' },
    { name: 'About Bako Cars', id: 'about' },
    { name: 'Directions & Contact', id: 'contact' },
    { name: 'Home Lot Showcase', id: 'home' }
  ];

  const handleLinkClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-stone-800 text-stone-400 py-16 px-4 sm:px-6 lg:px-8 relative" id="master-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Brand Information column */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleLinkClick('home')}>
            <div className="w-10 h-10 bg-[#8b5e3c] rounded-sm flex items-center justify-center font-serif font-bold text-xl text-black italic shadow-md">
              B
            </div>
            <div>
              <span className="block text-xl font-serif font-bold tracking-tighter uppercase text-stone-100 leading-none">
                Bako Cars
              </span>
              <span className="block text-[9px] tracking-[0.25em] font-mono text-[#a67c52] font-semibold mt-1 uppercase">
                PREMIUM AUTOMOBILES
              </span>
            </div>
          </div>

          <p className="text-stone-500 text-xs font-sans leading-relaxed">
            Abuja’s licensed premium auto dealer situated at Garki behind Tsukunda House. We sell pristine Tokunbo (foreign used) SUVs, fully duty cleared sedans, and custom imports across all 36 states in Nigeria. 
          </p>

          <div className="flex space-x-3">
            <a
              href="https://www.instagram.com/bakocars_"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-[#0d0d0d] border border-stone-800 hover:border-[#8b5e3c] text-stone-300 hover:text-white rounded-sm flex items-center justify-center transition-colors shadow-sm"
              title="Instagram Page Feed"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={getGeneralWhatsAppLink('07058099349')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-[#8b5e3c]/10 border border-[#8b5e3c]/30 hover:border-[#8b5e3c] text-[#8b5e3c] rounded-sm flex items-center justify-center transition-colors shadow-sm"
              title="Chat Directly on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation Quick Links Column */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="text-white text-xs font-mono font-bold uppercase tracking-widest border-l-2 border-[#8b5e3c] pl-3">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs font-sans">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleLinkClick(link.id)}
                  className="hover:text-[#a67c52] hover:underline transition-colors block text-left cursor-pointer"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Physical Address Showyard Details */}
        <div className="md:col-span-4 space-y-4 text-left">
          <h4 className="text-white text-xs font-mono font-bold uppercase tracking-widest border-l-2 border-[#8b5e3c] pl-3">
            Physical Showyard
          </h4>
          
          <div className="space-y-3.5 text-xs leading-relaxed font-sans text-stone-400">
            <p className="flex items-start">
              <MapPin className="w-4 h-4 mr-2.5 text-[#8b5e3c] shrink-0 mt-0.5" />
              <span>
                2FWF+FH2, Behind Tsukunda House, <br />
                Garki Area 11, Abuja, <br />
                Federal Capital Territory, Nigeria.
              </span>
            </p>
            <p className="flex items-center">
              <Phone className="w-4 h-4 mr-2.5 text-[#8b5e3c] shrink-0" />
              <a href="tel:07058099349" className="hover:text-white transition-all">07058099349</a>
              <span className="mx-2 text-stone-850">|</span>
              <a href="tel:08167332017" className="hover:text-white transition-all">08167332017</a>
            </p>
            <p className="text-[10px] text-stone-500 font-mono tracking-wide flex items-center bg-[#0d0d0d] p-3 rounded-sm border border-stone-800">
              <Star className="w-3 mx-1 text-[#8b5e3c] mr-1.5 fill-[#8b5e3c] animate-pulse" />
              <span>Abuja Showyard Lot is Completely Open to Inspections!</span>
            </p>
          </div>
        </div>

      </div>

      {/* Under line Credits and compliance terms */}
      <hr className="border-stone-900 border-t my-10 max-w-7xl mx-auto" />

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-stone-600 text-[10px] font-mono tracking-widest space-y-4 sm:space-y-0 text-center uppercase">
        <div>
          &copy; {currentYear} BAKO CARS NIGERIA • ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center justify-center space-x-1.5">
          <span>VERIFIED LUXURY TOKUNBO & BRAND NEW IMPORTS IN NIGERIA</span>
        </div>
      </div>
    </footer>
  );
}
