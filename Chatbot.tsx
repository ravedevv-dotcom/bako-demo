/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { CARS_DATA, formatNaira } from './cars';
import { Car } from './types';
import { Send, MessageSquare, X, Bot, Sparkles, MapPin, Calendar, ChevronRight, Phone, Clock } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  suggestedCars?: Car[];
  actionLink?: { label: string; action: () => void };
}

interface ChatbotProps {
  onSelectCar: (car: Car) => void;
}

export default function Chatbot({ onSelectCar }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome messages
  useEffect(() => {
    setMessages([
      {
        id: 'welcome-1',
        sender: 'bot',
        text: "Habari! Welcome to Bako Cars Abuja showroom. I am Bako AI, your 24/7 digital concierge. 🪙",
        timestamp: new Date()
      },
      {
        id: 'welcome-2',
        sender: 'bot',
        text: "I can help you search our active car lots, filter by your budget, provide showroom directions, or assist in scheduling an Abuja gate pass & test drive. What are you looking for today?",
        timestamp: new Date()
      }
    ]);
  }, []);

  // Autoscroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleToggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0);
    }
  };

  const addBotMessageWithSimulation = (text: string, suggestedCars?: Car[], actionLink?: { label: string; action: () => void }) => {
    setIsTyping(true);
    // Simulate natural response latency
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(2, 9),
          sender: 'bot',
          text,
          timestamp: new Date(),
          suggestedCars,
          actionLink
        }
      ]);
    }, 1000);
  };

  const generateBotReply = (userText: string) => {
    const text = userText.toLowerCase().trim();

    // 1. Showroom Location / Opening hours
    if (text.includes('location') || text.includes('address') || text.includes('where') || text.includes('showroom') || text.includes('office') || text.includes('abuja')) {
      const responseText = "Our premium automobiles are located across three elite showrooms in Abuja:\n\n" +
        "📍 **Main Showroom**: Tsukunda House, Constitution Ave, Central Business District, Abuja.\n" +
        "📍 **Garki II Lot**: Behind Church Gate, Garki II, Abuja.\n" +
        "📍 **Garki Lot**: Area 11 Showroom.\n\n" +
        "We are open Monday to Saturday, from **08:00 AM - 06:00 PM** (Closed Sundays). Verified drivers can request gate-pass entrance for test drives!";
      addBotMessageWithSimulation(responseText);
      return;
    }

    // 2. Test drive requests / Gatepasses
    if (text.includes('test drive') || text.includes('book') || text.includes('schedule') || text.includes('gate') || text.includes('pass') || text.includes('visit') || text.includes('appointment')) {
      const responseText = "Excellent decision! Bako Cars test drive permits are scheduled via an Abuja showroom gate-pass. 🎟️\n\n" +
        "To request a test drive, simply select any car in our lot, click **'CAR SPEC'**, and submit the **'REQUEST A TEST DRIVE'** booking form. Our concierge will lock in your session immediately.\n\n" +
        "Would you like to browse a list of featured arrivals to select from?";
      addBotMessageWithSimulation(responseText, CARS_DATA.filter(c => c.isFeatured));
      return;
    }

    // 3. Contact information / phone numbers / WhatsApp
    if (text.includes('contact') || text.includes('phone') || text.includes('number') || text.includes('whatsapp') || text.includes('representative') || text.includes('call')) {
      const responseText = "Our representative lines are open 24/7. You can connect with our Sales Managers directly:\n\n" +
        "📞 **Call/WhatsApp**: 0816 733 2017\n" +
        "📞 **Alternative Line**: 0705 809 9349\n\n" +
        "Or chat with us now via WhatsApp for rapid negotiation!";
      addBotMessageWithSimulation(responseText, undefined, {
        label: "Secure Carriage / Inquire on WhatsApp",
        action: () => window.open("https://wa.me/2347058099349?text=Hello%20Bako%20Cars,%20I%20am%20chatting%20with%20your%20assistant%2520and%2520would%2520like%2520to%2520negotiate.", "_blank")
      });
      return;
    }

    // 4. Budget matching
    if (text.includes('under') || text.includes('budget') || text.includes('below') || text.includes('cheap') || text.includes('price') || text.includes('million') || text.includes('naira') || text.includes('₦') || text.includes('30') || text.includes('60') || text.includes('cost')) {
      let budgetLimit = 1000000000; // default large
      let isUnder = true;

      if (text.includes('30') || text.includes('thirty')) {
        budgetLimit = 30000000;
      } else if (text.includes('60') || text.includes('sixty')) {
        budgetLimit = 60000000;
      } else if (text.includes('20') || text.includes('twenty')) {
        budgetLimit = 20000000;
      }

      const matches = CARS_DATA.filter(c => c.price > 0 && c.price <= budgetLimit);
      
      if (matches.length > 0) {
        const responseText = `I found ${matches.length} premium cars matching your budget constraint (Under ₦${(budgetLimit / 1000000).toFixed(0)} Million). All cars have original customs clearance papers:`;
        addBotMessageWithSimulation(responseText, matches.slice(0, 3));
      } else {
        const responseText = "Our premium arrivals generally start around ₦18 Million. Here are our main entries currently in the showroom lot. Would you like to check them out?";
        addBotMessageWithSimulation(responseText, CARS_DATA.slice(0, 3));
      }
      return;
    }

    // 5. Electric/hybrid lots
    if (text.includes('electric') || text.includes('tesla') || text.includes('ev') || text.includes('hybrid') || text.includes('charge') || text.includes('battery')) {
      const matches = CARS_DATA.filter(c => c.fuel === 'Electric' || c.fuel === 'Hybrid');
      const responseText = "⚡ **Charge the Future!** Bako Cars is a leading supplier of premium EVs in Nigeria.\n\n" +
        "We guarantee full home-chargers installation instructions. Supercharging stations are now increasingly active in Abuja and Lagos (with average 400km driving range fully loaded).\n\n" +
        "Check out our available Electric and Hybrid stock lots:";
      addBotMessageWithSimulation(responseText, matches);
      return;
    }

    // 6. Search matches by brand/model keyword
    const brands = ['toyota', 'audi', 'mercedes', 'benz', 'tesla', 'camry', 'lexus', 'hyundai', 'kia', 'honda'];
    const matchedBrand = brands.find(b => text.includes(b));
    
    if (matchedBrand) {
      let q = matchedBrand;
      if (text.includes('camry')) q = 'camry';
      const matches = CARS_DATA.filter(c => 
        c.make.toLowerCase().includes(q) || 
        c.model.toLowerCase().includes(q)
      );

      if (matches.length > 0) {
        const responseText = `Bako Showroom has matching custom lots in stock for **${matchedBrand.toUpperCase()}**:\n\nOriginal documents and customs duties are fully paid. Here are the files:`;
        addBotMessageWithSimulation(responseText, matches);
      } else {
        const responseText = `We currently do not have a ${matchedBrand.toUpperCase()} in our immediate yard, but we can custom-source import it for you from Brussels or Houston within 21 days! Here are other arrivals you might like:`;
        addBotMessageWithSimulation(responseText, CARS_DATA.filter(c => c.isFeatured).slice(0, 3));
      }
      return;
    }

    // 7. Standard catalog listings
    if (text.includes('car') || text.includes('all') || text.includes('list') || text.includes('catalog') || text.includes('inventory') || text.includes('what') || text.includes('buy') || text.includes('available')) {
      const responseText = "Here are a few high-spotlight premium lots in our showroom ready for immediate transfer:";
      addBotMessageWithSimulation(responseText, CARS_DATA.filter(c => c.isFeatured).slice(0, 4));
      return;
    }

    // Default Fallback Response
    const responseText = "I understard you're inquiring about our premium lots. 🌟\n\n" +
      "At Bako Cars, every lot is subjected to a comprehensive multi-point inspection, guaranteed **Clean Title (Customs cleared with duty receipt)**, and **Verified Mileage**.\n\n" +
      "Would you like me to show you our featured luxury list, or do you have a specific brand in mind?";
    addBotMessageWithSimulation(responseText, CARS_DATA.filter(c => c.isFeatured).slice(0, 2));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText;
    setInputText('');

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'user',
        text: userMsg,
        timestamp: new Date()
      }
    ]);

    generateBotReply(userMsg);
  };

  const handleSelectQuickOption = (optionText: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'user',
        text: optionText,
        timestamp: new Date()
      }
    ]);
    generateBotReply(optionText);
  };

  return (
    <>
      {/* 24/7 Chatbot Toggle Floating Bubble */}
      <button
        onClick={handleToggleChat}
        className="fixed bottom-8 right-8 sm:bottom-8 sm:right-8 z-50 bg-[#8b5e3c] hover:bg-[#a67c52] text-[#050505] p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border border-stone-800 flex items-center justify-center cursor-pointer group"
        title="Chat with Bako Virtual AI Showroom"
        id="chatbot-trigger-bubble"
      >
        {isOpen ? (
          <X className="w-6 h-6 stroke-[2.5]" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6 stroke-[2.5] group-hover:rotate-6 transition-transform" />
            {!isOpen && unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 border border-black text-white text-[9px] font-bold font-mono px-1.5 py-0.5 rounded-full animate-bounce">
                {unreadCount}
              </span>
            )}
          </div>
        )}
      </button>

      {/* Floating Chat Panel Drawer */}
      {isOpen && (
        <div 
          className="fixed bottom-24 right-4 sm:right-8 z-50 w-[92vw] sm:w-[400px] h-[75vh] max-h-[600px] bg-[#0c0c0c] border border-stone-800 rounded-none shadow-2xl flex flex-col justify-between overflow-hidden font-sans animate-fadeIn" 
          id="bako-chatbot-panel"
        >
          {/* A. Branded Header */}
          <div className="bg-[#121212] px-5 py-4 border-b border-stone-850 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#8b5e3c]/15 text-[#8b5e3c] border border-[#8b5e3c]/20 flex items-center justify-center rounded-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-left animate-fadeIn">
                <div className="flex items-center space-x-1.5">
                  <h3 className="text-sm font-serif font-light text-stone-100">Bako Concierge</h3>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" title="System Active (24/7)"></span>
                </div>
                <p className="text-[9px] font-mono tracking-widest text-[#a67c52] uppercase font-bold">Virtual Showroom Helper</p>
              </div>
            </div>
            
            <button
              onClick={handleToggleChat}
              className="text-stone-400 hover:text-stone-200 border border-stone-850 p-1 bg-stone-900/40 rounded-none cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* B. Messages Container */}
          <div className="flex-grow p-4 overflow-y-auto bg-[#070707] space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto items-end text-right animate-fadeIn' : 'mr-auto items-start text-left animate-fadeIn'
                }`}
              >
                {/* Meta details */}
                <span className="text-[8px] font-mono text-stone-600 mb-1">
                  {msg.sender === 'bot' ? 'Bako AI' : 'Showroom Guest'} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>

                {/* Message Bubble Card */}
                <div
                  className={`p-3 text-xs leading-relaxed transition-all whitespace-pre-line rounded-none border ${
                    msg.sender === 'user'
                      ? 'bg-[#8b5e3c] border-[#8b5e3c] text-black font-medium'
                      : 'bg-[#101010] border-stone-850 text-stone-300'
                  }`}
                >
                  {msg.text}

                  {/* Suggestion action link */}
                  {msg.actionLink && (
                    <button
                      onClick={msg.actionLink.action}
                      className="mt-3 block w-full bg-[#8b5e3c]/20 border border-[#8b5e3c]/40 hover:bg-[#8b5e3c]/40 hover:border-[#8b5e3c] text-[#a67c52] hover:text-white font-mono uppercase text-[9px] font-bold py-2 px-3 text-center transition-all cursor-pointer rounded-none"
                    >
                      {msg.actionLink.label}
                    </button>
                  )}
                </div>

                {/* Suggested Cars nested deck inside Chatbot */}
                {msg.suggestedCars && msg.suggestedCars.length > 0 && (
                  <div className="mt-3 w-full space-y-2.5 max-w-[280px]">
                    {msg.suggestedCars.map((car) => (
                      <div
                        key={car.id}
                        className="bg-[#121212] border border-stone-850 hover:border-[#8b5e3c]/40 p-2 flex items-center space-x-2.5 transition-all text-left"
                      >
                        <img
                          src={car.image || null}
                          alt=""
                          className="w-12 h-10 object-cover border border-stone-800 flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-grow min-w-0">
                          <h4 className="text-[11px] font-sans font-semibold text-stone-200 truncate leading-tight">
                            {car.year} {car.make} {car.model}
                          </h4>
                          <p className="text-[10px] font-mono text-[#a67c52] font-semibold tracking-tight mt-0.5">
                            {formatNaira(car.price)}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setIsOpen(false);
                            onSelectCar(car);
                          }}
                          className="p-1.5 bg-[#8b5e3c]/15 text-[#a67c52] hover:bg-[#8b5e3c] hover:text-black hover:scale-105 transition-all cursor-pointer rounded-none"
                          title="Open specification sheet"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Simulated Typist loader */}
            {isTyping && (
              <div className="flex flex-col items-start mr-auto max-w-[85%] text-left">
                <span className="text-[8px] font-mono text-stone-600 mb-1">Bako AI is typing...</span>
                <div className="p-3 bg-[#101010] border border-stone-850 rounded-none flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* C. Quick Preset Options Chips */}
          {messages.length > 0 && !isTyping && (
            <div className="p-3 bg-[#0a0a0a] border-t border-b border-stone-850 overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-2 shrink-0">
              {[
                { label: '🚘 Show Stock Lots', val: 'Show all cars in stock' },
                { label: '💰 Under ₦30M lots', val: 'Show cars under 30 million' },
                { label: '⚡ Electric / hybrid lots', val: 'Show electric hybrid cars' },
                { label: '📍 Abuja Showrooms', val: 'Where are your showrooms located?' },
                { label: '📅 How to Test Drive', val: 'How can I schedule a test drive?' }
              ].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectQuickOption(opt.val)}
                  className="px-2.5 py-1.5 bg-[#121212] hover:bg-stone-900 border border-stone-850 hover:border-stone-750 text-[10px] text-stone-300 font-mono tracking-wide rounded-none cursor-pointer select-none"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* D. Input Bar */}
          <form onSubmit={handleSendMessage} className="bg-[#121212] p-3 border-t border-stone-850 flex gap-2 shrink-0">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask Bako AI (e.g. Mercedes under 40M)..."
              className="flex-grow bg-[#050505] border border-stone-850 px-3 py-2 text-stone-200 placeholder-stone-600 text-xs focus:outline-none focus:border-[#8b5e3c] rounded-none font-sans"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-[#8b5e3c] disabled:opacity-40 hover:bg-[#a67c52] transition-colors py-2 px-3 text-black font-semibold rounded-none cursor-pointer flex items-center justify-center shrink-0"
              title="Send Message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
