/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Phone, MapPin, Instagram, Mail, MessageCircle, Clock, ChevronRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getGeneralWhatsAppLink } from './cars';
import { ContactMessage } from './types';

export default function Contact() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: '',
    email: '',
    phone: '',
    interest: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const carInterests = [
    'General Inquiry',
    'Toyota Spec Sourcing',
    'Mercedes AMG Luxury Sourcing',
    'Lexus Spec Sourcing',
    'Custom Container Import',
    'Nationwide Flatbed Freight Quotes'
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      // Simulate database saving
      setTimeout(() => {
        setSubmitted(true);
      }, 600);
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      interest: 'General Inquiry',
      message: ''
    });
    setSubmitted(false);
  };

  const locationDetails = {
    address: '2FWF+FH2, behind Tsukunda House, In, Abuja 900103, Federal Capital Territory, Abuja, Nigeria',
    landmark: 'Behind Tsukunda House, Garki Area 11, Abuja',
    hours: [
      { days: 'Monday – Friday', hours: '8:00 AM – 6:00 PM' },
      { days: 'Saturdays', hours: '9:00 AM – 4:00 PM' },
      { days: 'Sundays', hours: 'By Specific Appointment Only' }
    ]
  };

  return (
    <div id="contact-us-page" className="bg-[#0a0a0a] min-h-screen text-stone-300 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold block mb-3">
            GET IN TOUCH
          </span>
          <h1 className="text-3xl sm:text-6xl font-serif font-light tracking-tight text-stone-100 mt-4 leading-tight animate-fadeIn">
            Contact Bako <span className="italic text-[#a67c52]">Cars Abuja</span>
          </h1>
          <p className="text-stone-500 font-sans text-xs mt-4 leading-relaxed font-light">
            Need directions to our showyard? Want a specific car valuation or status updates on custom container arrivals? We are at your service.
          </p>
        </div>

        {/* Primary Contact Row Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-stretch">
          
          {/* Spec Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10 h-full bg-[#050505] border border-stone-900 p-10 rounded-none">
            <div className="space-y-8">
              <h2 className="text-2xl font-serif font-light text-stone-100 leading-tight">
                Showroom <span className="italic text-[#a67c52]">Lot Details</span>
              </h2>
              <p className="text-stone-500 font-sans text-xs leading-relaxed font-light">
                We operate from a secure, well-lighted yard behind Tsukunda House, Garki Area 11 in Abuja. Visit us to test drives and check customs papers.
              </p>
 
              <hr className="border-stone-900" />
 
              {/* Specific Listing Rows */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#0c0c0c] border border-stone-900 rounded-none flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#8b5e3c]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-[#eeeeee] uppercase leading-none font-bold">Our Main Abuja Yard</h4>
                    <p className="text-stone-400 font-sans text-[11px] leading-relaxed mt-2 font-light">
                      {locationDetails.address}
                    </p>
                    <span className="text-[9px] text-[#8b5e3c] font-mono block mt-2 tracking-widest uppercase font-bold">
                      LANDMARK: {locationDetails.landmark}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#0c0c0c] border border-stone-900 rounded-none flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#8b5e3c]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-[#eeeeee] uppercase leading-none font-bold">Sales & Inquiries</h4>
                    <p className="text-stone-400 font-sans text-xs mt-2.5 space-y-1.5 font-light">
                      <a href="tel:07058099349" className="block hover:text-[#a67c52] transition-colors leading-none">07058099349 (Primary)</a>
                      <a href="tel:08167332017" className="block hover:text-[#a67c52] transition-colors leading-none mt-1">08167332017 (Showroom Support)</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#0c0c0c] border border-stone-900 rounded-none flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4 text-[#8b5e3c]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-[#eeeeee] uppercase leading-none font-bold">Verified Instagram</h4>
                    <p className="text-stone-400 font-sans text-xs mt-2 font-light">
                      <a
                        href="https://www.instagram.com/bakocars_"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#a67c52] transition-colors"
                      >
                        @bakocars_
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
 
            {/* Working Hours listing component */}
            <div className="bg-[#0c0c0c] p-6 border border-stone-900 rounded-none">
              <h4 className="text-[9px] font-mono font-bold tracking-[0.25em] text-[#8b5e3c] uppercase mb-4 flex items-center shrink-0">
                <Clock className="w-3.5 h-3.5 mr-1.5 text-[#8b5e3c]" />
                <span>SHOWROOM HOURS (ABUJA)</span>
              </h4>
              <div className="space-y-2.5 text-xs font-sans text-stone-400">
                {locationDetails.hours.map((h, i) => (
                  <div key={i} className="flex justify-between border-b border-stone-900 pb-2 last:border-0 last:pb-0 font-light">
                    <span className="text-stone-500">{h.days}</span>
                    <span className="font-semibold text-stone-200">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
 
          {/* Form Interactive callback Panel */}
          <div className="lg:col-span-7 bg-[#050505] border border-stone-900 p-10 rounded-none flex flex-col justify-between relative">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6" id="contact-support-form">
                <div>
                  <h2 className="text-2xl font-serif font-light text-stone-100 leading-tight">
                    Send Showroom <span className="italic text-[#a67c52]">Callback Message</span>
                  </h2>
                  <p className="text-stone-400 text-xs mt-2 font-sans font-light">
                    Complete this form and our senior sales representative will call your number with stock options inside 15-30 minutes.
                  </p>
                </div>
 
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-mono uppercase text-stone-500 tracking-widest mb-2 font-bold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g Hon. Yusuf Bello"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0c0c0c] border border-stone-900 focus:border-[#8b5e3c] focus:outline-none rounded-none px-4 py-3 text-xs text-white placeholder-stone-800 transition-colors font-light"
                    />
                  </div>
 
                  <div>
                    <label className="block text-[9px] font-mono uppercase text-stone-500 tracking-widest mb-2 font-bold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 08123456789"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#0c0c0c] border border-stone-900 focus:border-[#8b5e3c] focus:outline-none rounded-none px-4 py-3 text-xs text-white placeholder-stone-800 transition-colors font-light"
                    />
                  </div>
                </div>
 
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-mono uppercase text-stone-500 tracking-widest mb-2 font-bold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. buyer@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0c0c0c] border border-stone-900 focus:border-[#8b5e3c] focus:outline-none rounded-none px-4 py-3 text-xs text-white placeholder-stone-800 transition-colors font-light"
                    />
                  </div>
 
                  <div>
                    <label className="block text-[9px] font-mono uppercase text-stone-500 tracking-widest mb-2 font-bold">
                      Vehicle Interest
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full bg-[#0c0c0c] border border-stone-900 focus:border-[#8b5e3c] focus:outline-none rounded-none px-4 py-3 text-xs text-stone-300 transition-colors font-light"
                    >
                      {carInterests.map((interest) => (
                        <option key={interest} value={interest} className="bg-[#121212]">
                          {interest}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
 
                <div>
                  <label className="block text-[9px] font-mono uppercase text-stone-500 tracking-widest mb-2 font-bold">
                    Message Detail
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter specs you want us to source, budget range, transmission mode, color options..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#0c0c0c] border border-stone-900 focus:border-[#8b5e3c] focus:outline-none rounded-none p-4 text-xs text-white placeholder-stone-800 resize-none transition-colors font-light"
                  />
                </div>
 
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    type="submit"
                    className="bg-[#8b5e3c] hover:bg-[#a67c52] text-black font-bold font-mono tracking-widest text-[10px] py-4 px-8 rounded-none transition-colors cursor-pointer text-center uppercase flex-grow"
                    id="submit-callback-btn"
                  >
                    Submit Booking Request
                  </button>
 
                  <a
                    href={getGeneralWhatsAppLink('07058099349')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#0c0c0c] hover:bg-[#121212] border border-stone-900 text-stone-300 hover:text-white font-bold font-mono tracking-widest text-[10px] uppercase py-4 px-6 rounded-none flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Direct WhatsApp Chat</span>
                  </a>
                </div>
              </form>
            ) : (
              /* Submission Success Feedback Screen */
              <div className="flex flex-col items-center justify-center text-center p-8 space-y-6 h-full min-h-[350px] animate-fadeIn" id="contact-success-state">
                <div className="w-16 h-16 bg-stone-950 border border-[#8b5e3c] rounded-none flex items-center justify-center shadow-lg">
                  <ShieldCheck className="w-8 h-8 text-[#8b5e3c] animate-pulse" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-serif font-light text-stone-100 leading-tight">Callback Scheduled</h3>
                  <p className="text-stone-400 font-sans text-xs mt-3 leading-relaxed max-w-sm mx-auto font-light">
                    Thank you, <strong className="text-stone-200 font-medium">{formData.name}</strong>. Your vehicle interest <strong className="text-stone-200 font-medium">"{formData.interest}"</strong> has been registered.
                  </p>
                  <p className="text-stone-500 font-sans text-xs mt-2 leading-relaxed max-w-sm mx-auto font-light">
                    A showroom specialist is validating appropriate lots in Garki right now, and will call your phone number <strong className="text-[#a67c52] font-mono">{formData.phone}</strong> shortly.
                  </p>
                </div>
 
                <button
                  onClick={handleResetForm}
                  className="bg-[#0c0c0c] hover:bg-[#121212] text-stone-400 hover:text-white font-mono text-[9px] tracking-widest uppercase py-3.5 px-6 rounded-none transition-colors border border-stone-900 cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            )}
          </div>
        </div>
 
        {/* Dynamic Map Placement */}
        <section className="bg-[#050505] border border-stone-900 rounded-none p-10 text-center" id="showroom-map">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 text-left animate-fadeIn">
            <div>
              <span className="text-xs font-mono tracking-[0.3em] text-[#8b5e3c] uppercase font-bold block mb-2">
                DIRECTIONS
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-light text-stone-100 leading-tight">Locate Bako Cars Garki Showroom</h3>
              <p className="text-stone-500 text-xs mt-2 leading-relaxed font-sans font-light">
                We are strategically positioned coordinates just behind Tsukunda House, Abuja.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=behind+Tsukunda+House+Abuja"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-[10px] font-mono tracking-widest font-bold text-[#8b5e3c] hover:text-[#a67c52] transition-colors"
            >
              <span>OPEN IN GOOGLE MAPS</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
 
          {/* Interactive Abuja Map Graphic design container */}
          <div className="relative aspect-video max-h-[350px] bg-stone-950 border border-stone-900 rounded-none overflow-hidden flex flex-col justify-center items-center p-6 text-stone-600">
            {/* Artistic dark-themed vector style grid overlay */}
            <div className="absolute inset-0 bg-[#000000] opacity-40 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(#222222_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
            <div className="absolute inset-0 bg-stone-900/10 pointer-events-none" />
 
            {/* Custom stylized map marker vector UI */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative mb-4 flex justify-center items-center">
                <div className="absolute w-20 h-20 bg-[#8b5e3c]/15 rounded-full animate-ping pointer-events-none" />
                <div className="absolute w-12 h-12 bg-[#8b5e3c]/25 rounded-full pointer-events-none" />
                <div className="w-10 h-10 bg-black border border-[#8b5e3c] rounded-none flex items-center justify-center shadow-lg relative">
                  <MapPin className="w-5 h-5 text-[#8b5e3c] animate-bounce" />
                </div>
              </div>
 
              <h4 className="text-stone-200 font-serif font-light text-md text-center tracking-wide">
                Bako Cars Showyard Garki
              </h4>
              <p className="text-stone-500 font-mono text-[9px] text-center mt-2 uppercase tracking-widest leading-relaxed">
                2FWF+FH2, Behind Tsukunda House <br /> Garki, Abuja 900103, Nigeria
              </p>
              
              <a
                href="https://www.google.com/maps/search/?api=1&query=behind+Tsukunda+House+Abuja"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 bg-[#0a0a0a] hover:bg-stone-900 border border-stone-900 text-stone-400 hover:text-white font-mono text-[9px] tracking-widest uppercase px-6 py-3 rounded-none transition-colors flex items-center space-x-1.5 shadow-md cursor-pointer"
              >
                <span>Navigate to Showyard</span>
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
