/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Car, MessageCircle, Phone, Instagram, MapPin } from 'lucide-react';
import { getGeneralWhatsAppLink } from './cars';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Inventory', id: 'inventory' },
    { name: 'My Favorites', id: 'favorites' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact Us', id: 'contact' }
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0f0f0f]/95 backdrop-blur-md border-b border-stone-800 text-white" id="main-navigation">
      {/* Top micro bar for SEO and Abuja-based identification */}
      <div className="bg-[#050505] text-[10px] font-mono py-2 px-4 border-b border-stone-800/60 flex flex-wrap justify-between items-center text-stone-400">
        <div className="flex items-center space-x-4">
          <span className="flex items-center tracking-wider">
            <MapPin className="w-3 h-3 mr-1 text-[#8b5e3c]" />
            ABUJA, NIGERIA
          </span>
          <span className="hidden sm:inline text-stone-800">|</span>
          <span className="hidden sm:inline lowercase tracking-wide italic text-stone-500">verified cars • trusted deals</span>
        </div>
        <div className="flex items-center space-x-4 tracking-wider">
          <a href="tel:07058099349" className="hover:text-white transition-colors flex items-center">
            <Phone className="w-3 h-3 mr-1 text-[#8b5e3c]" />
            0705 809 9349
          </a>
          <span className="text-stone-800">|</span>
          <a href="https://www.instagram.com/bakocars_" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center">
            <Instagram className="w-3 h-3 mr-1 text-[#8b5e3c]" />
            @BAKOCARS_
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Luxury Branding */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 focus:outline-none group text-left cursor-pointer"
            id="logo-button"
          >
            {/* Elegant serif letter B block */}
            <div className="w-10 h-10 bg-[#8b5e3c] rounded-sm flex items-center justify-center font-serif font-bold text-xl text-black italic shadow-md transition-transform duration-300 group-hover:scale-105">
              B
            </div>
            <div>
              <span className="block text-2xl font-serif font-bold tracking-tighter uppercase text-stone-100 leading-none">
                Bako Cars
              </span>
              <span className="block text-[9px] tracking-[0.25em] font-mono text-[#a67c52] font-semibold mt-1 uppercase">
                PREMIUM AUTOMOBILES
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer ${
                  currentPage === item.id
                    ? 'text-[#8b5e3c] border-b border-[#8b5e3c] font-bold'
                    : 'text-stone-400 hover:text-[#8b5e3c]'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* CTA WhatsApp Button */}
          <div className="hidden md:flex items-center">
            <a
              href={getGeneralWhatsAppLink('07058099349')}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#8b5e3c] text-[#8b5e3c] bg-[#8b5e3c]/5 hover:bg-[#8b5e3c] hover:text-black font-semibold text-xs font-mono tracking-widest uppercase py-2.5 px-5 rounded-sm flex items-center space-x-2 transition-all duration-300"
              id="cta-whatsapp-nav"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>NATIONWIDE DELIVERY</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-800 focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#161616] border-t border-stone-800/80 animate-fadeIn" id="mobile-navigation-dropdown">
          <div className="px-2 pt-3 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md text-base ${
                  currentPage === item.id
                    ? 'bg-[#8C6239]/30 text-white font-semibold border-l-4 border-[#8C6239]'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="pt-4 pb-2 border-t border-stone-800 mt-3 px-4">
              <a
                href={getGeneralWhatsAppLink('07058099349')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 text-sm uppercase font-mono tracking-wider transition-colors"
                id="cta-whatsapp-mobile"
              >
                <MessageCircle className="w-4 h-4 fill-black" />
                <span>Chat with Sales</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
