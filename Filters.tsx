/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, SlidersHorizontal, RefreshCw, ArrowUpDown } from 'lucide-react';

interface FiltersProps {
  search: string;
  setSearch: (val: string) => void;
  selectedType: string;
  setSelectedType: (val: string) => void;
  selectedCondition: string;
  setSelectedCondition: (val: string) => void;
  selectedMake: string;
  setSelectedMake: (val: string) => void;
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
}

export default function Filters({
  search,
  setSearch,
  selectedType,
  setSelectedType,
  selectedCondition,
  setSelectedCondition,
  selectedMake,
  setSelectedMake,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy
}: FiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const carTypes: { label: string; value: string }[] = [
    { label: 'All Types', value: 'all' },
    { label: 'SUVs', value: 'SUV' },
    { label: 'Sedans', value: 'Sedan' },
    { label: 'Luxury Cars', value: 'Luxury' },
    { label: 'Trucks', value: 'Truck' }
  ];

  const sortOptions = [
    { label: 'Release Year (Newest)', value: 'year-desc' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' },
    { label: 'Popularity/Featured', value: 'featured' }
  ];

  const handleReset = () => {
    setSearch('');
    setSelectedType('all');
    setSelectedCondition('');
    setSelectedMake('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('featured');
  };

  const activeFilterCount = 
    (search ? 1 : 0) + 
    (selectedType !== 'all' ? 1 : 0) + 
    (selectedCondition ? 1 : 0) + 
    (selectedMake ? 1 : 0) + 
    (minPrice ? 1 : 0) + 
    (maxPrice ? 1 : 0);

  return (
    <div className="bg-[#0b0b0b] rounded-none p-6 border border-stone-800 text-stone-300" id="car-search-interface">
      {/* Primary Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-3.5 h-4 w-4 text-stone-500" />
        <input
          type="text"
          placeholder="Type anything to search (e.g., brand, model, features, year)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-[#0d0d0d] border border-stone-855 rounded-none text-xs placeholder-stone-600 text-stone-100 focus:outline-none focus:border-[#8b5e3c] transition-all"
          id="full-text-search-input"
        />
      </div>

      {/* Primary Filtering Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between pb-3 border-b border-stone-900/50">
        <div className="text-xs font-mono text-stone-500 uppercase tracking-wider flex items-center">
          <SlidersHorizontal className="h-3.5 w-3.5 mr-2 text-[#8b5e3c]" />
          <span>Segment &amp; Format Specifications</span>
        </div>

        {/* Quick Buttons */}
        <div className="flex gap-2 text-[#a67c52]">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`flex items-center space-x-2 px-5 py-3 rounded-none border text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
              showAdvanced || activeFilterCount > 0
                ? 'bg-[#8b5e3c]/10 border-[#8b5e3c] text-[#a67c52]'
                : 'bg-[#0d0d0d] border-stone-855 text-stone-400 hover:text-stone-200'
            }`}
            id="advanced-filters-btn"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Search Filters</span>
            {activeFilterCount > 0 && (
              <span className="bg-[#8b5e3c] text-black text-[10px] w-4.5 h-4.5 flex items-center justify-center font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center space-x-2 px-5 py-3 bg-stone-900 border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-stone-200 rounded-none text-xs font-mono uppercase tracking-wider cursor-pointer transition-colors"
              title="Reset all filters"
              id="reset-filters-btn"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Category Swiper */}
      <div className="flex items-center space-x-2 overflow-x-auto py-4 -mx-2 px-2 scrollbar-hide">
        <div className="text-stone-500 text-[10px] font-mono tracking-widest mr-2 uppercase shrink-0">
          BODY TYPE:
        </div>
        {carTypes.map((type) => (
          <button
            key={type.value}
            type="button"
            onClick={() => setSelectedType(type.value)}
            className={`px-4 py-1.5 rounded-none text-[11px] font-sans tracking-wide shrink-0 transition-all cursor-pointer border ${
              selectedType === type.value
                ? 'bg-[#8b5e3c] border-[#8b5e3c] text-black font-semibold'
                : 'bg-[#0d0d0d] border-stone-850 text-stone-400 hover:text-[#a67c52] hover:border-stone-800'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* Advanced Filter Drawdown Panel */}
      {(showAdvanced || activeFilterCount > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-5 border-t border-stone-850 animate-fadeIn" id="advanced-filters-panel">
          {/* Make Filter (Type-in) */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-widest mb-2">
              Type Vehicle Make
            </label>
            <input
              type="text"
              value={selectedMake}
              onChange={(e) => setSelectedMake(e.target.value)}
              placeholder="e.g. Toyota, Mercedes, Lexus"
              className="w-full bg-[#0d0d0d] border border-stone-850 rounded-none px-3 py-2.5 text-xs text-stone-300 placeholder-stone-700 focus:outline-none focus:border-[#8b5e3c] transition-all"
            />
          </div>

          {/* Condition Filter (Type-in) */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-widest mb-2">
              Type Condition
            </label>
            <input
              type="text"
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              placeholder="e.g. Tokunbo, Brand New"
              className="w-full bg-[#0d0d0d] border border-stone-850 rounded-none px-3 py-2.5 text-xs text-stone-300 placeholder-stone-700 focus:outline-none focus:border-[#8b5e3c] transition-all"
            />
          </div>

          {/* Price Range Fields (Type-in exactly) */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-widest mb-2">
              Price Range (₦ Millions)
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min ₦ M"
                className="w-1/2 bg-[#0d0d0d] border border-stone-850 rounded-none px-3 py-2.5 text-xs text-stone-200 placeholder-stone-750 focus:outline-none focus:border-[#8b5e3c] transition-all"
              />
              <span className="text-stone-600 text-xs font-mono">-</span>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max ₦ M"
                className="w-1/2 bg-[#0d0d0d] border border-stone-850 rounded-none px-3 py-2.5 text-xs text-stone-200 placeholder-stone-750 focus:outline-none focus:border-[#8b5e3c] transition-all"
              />
            </div>
          </div>

          {/* Sorting Control */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-stone-500 tracking-widest mb-2 flex items-center space-x-1">
              <ArrowUpDown className="w-3 h-3 text-stone-600" />
              <span>Sort Grid By</span>
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-[#0d0d0d] border border-stone-850 rounded-none px-3 py-2.5 text-xs text-stone-300 focus:outline-none focus:border-[#8b5e3c] transition-all"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
