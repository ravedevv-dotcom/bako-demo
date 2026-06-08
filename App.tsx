/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Home from './Home';
import About from './About';
import Inventory from './Inventory';
import Contact from './Contact';
import Favorites from './Favorites';
import { Car } from './types';
import Chatbot from './Chatbot';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCarForSpecs, setSelectedCarForSpecs] = useState<Car | null>(null);

  // Synced local state favorites key storage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bako_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('bako_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.warn('Failed to save favorites to localStorage:', e);
    }
  }, [favorites]);

  const handleToggleFavorite = (car: Car) => {
    setFavorites((prev) =>
      prev.includes(car.id) ? prev.filter((id) => id !== car.id) : [...prev, car.id]
    );
  };

  // Sync route or scroll changes
  useEffect(() => {
    // When page changes, clear any specific car detail spotlight if navigating away
    if (currentPage !== 'inventory') {
      setSelectedCarForSpecs(null);
    }
  }, [currentPage]);

  const handleSelectCarForDetails = (car: Car) => {
    setSelectedCarForSpecs(car);
    setCurrentPage('inventory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            onViewCarDetails={handleSelectCarForDetails} 
          />
        );
      case 'inventory':
        return (
          <Inventory 
            onSelectCar={setSelectedCarForSpecs}
            selectedCarFromHome={selectedCarForSpecs}
            clearSelectedCar={() => setSelectedCarForSpecs(null)}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'favorites':
        return (
          <Favorites
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewDetails={handleSelectCarForDetails}
            setCurrentPage={setCurrentPage}
          />
        );
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            onViewCarDetails={handleSelectCarForDetails} 
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-stone-200 font-sans antialiased selection:bg-[#8b5e3c] selection:text-black" id="bako-cars-app">
      {/* Dynamic Header Navbar with Active States */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Page Content Body with entry animation styling */}
      <main className="flex-grow">
        {renderCurrentPage()}
      </main>

      {/* Footer detailing addresses, mapping coordinates, customs compliance alerts */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* 24/7 Virtual Showroom AI Assistant */}
      <Chatbot onSelectCar={handleSelectCarForDetails} />
    </div>
  );
}

