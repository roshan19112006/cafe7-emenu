'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Utensils, Coffee, ShieldCheck, MapPin, Search } from 'lucide-react';
import { MenuCategoryType } from '@/types/cafe7';
import { useCart } from '@/context/CartContext';

interface HeaderProps {
  activeCategory: MenuCategoryType;
  onCategoryChange: (cat: MenuCategoryType) => void;
  onOpenMenuSelector: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  dietaryFilter: 'all' | 'veg' | 'non-veg';
  onDietaryFilterChange: (f: 'all' | 'veg' | 'non-veg') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onCategoryChange,
  onOpenMenuSelector,
  searchQuery,
  onSearchChange,
  dietaryFilter,
  onDietaryFilterChange,
}) => {
  const { totalItemCount, setIsCartDrawerOpen, tableNumber } = useCart();

  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E8D8C6] shadow-xs">
      {/* Top Banner / Table Indicator */}
      <div className="bg-[#2F2622] text-[#E8D8C6] text-[11px] py-1.5 px-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#D2B08A]" />
          <span>Cafe 7 • Valasaravakkam, Chennai</span>
        </div>
        <div className="flex items-center gap-3">
          {tableNumber && (
            <span className="font-bold text-[#D2B08A] bg-white/10 px-2 py-0.5 rounded-full">
              Dining at: {tableNumber}
            </span>
          )}
          <Link
            href="/admin/login"
            className="text-stone-300 hover:text-white flex items-center gap-1 font-medium transition"
          >
            <ShieldCheck className="w-3 h-3 text-[#D2B08A]" />
            <span>Staff Login</span>
          </Link>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-28 sm:w-32 h-10">
            <Image
              src="/images/cafe7-logo.webp"
              alt="Cafe 7"
              fill
              className="object-contain object-left group-hover:scale-102 transition-transform"
              priority
              onError={(e: any) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </Link>

        {/* Center: Dedicated BURGERS vs BEVERAGES Toggle */}
        <div className="flex items-center bg-[#F4EEE7] p-1 rounded-full border border-[#E8D8C6] shadow-2xs">
          <button
            onClick={() => onCategoryChange('burgers')}
            className={`flex items-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeCategory === 'burgers'
                ? 'bg-[#2F2622] text-white shadow-xs'
                : 'text-[#3B312C]/75 hover:text-[#2F2622]'
            }`}
          >
            <Utensils className="w-3.5 h-3.5 text-[#D2B08A]" />
            <span>BURGERS</span>
          </button>
          <button
            onClick={() => onCategoryChange('beverages')}
            className={`flex items-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeCategory === 'beverages'
                ? 'bg-[#2F2622] text-white shadow-xs'
                : 'text-[#3B312C]/75 hover:text-[#2F2622]'
            }`}
          >
            <Coffee className="w-3.5 h-3.5 text-[#D2B08A]" />
            <span>BEVERAGES</span>
          </button>
        </div>

        {/* Right: Cart Button & Menu Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenMenuSelector}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#E8D8C6] hover:border-[#A97A55] text-[#2F2622] transition cursor-pointer shadow-2xs"
            title="Switch Menu Popup"
          >
            <span>Change Menu</span>
          </button>

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative p-2.5 rounded-full bg-white border border-[#E8D8C6] hover:border-[#A97A55] text-[#2F2622] transition cursor-pointer shadow-2xs group"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform text-[#A97A55]" />
            {totalItemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E70044] text-[10px] font-bold text-white flex items-center justify-center border-2 border-white animate-scale-up">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sub Header Bar: Search & Dietary Filter (Inspired by TMM EMenu) */}
      <div className="bg-[#FAF8F4] border-t border-[#E8D8C6]/80 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A97A55]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder={`Search ${activeCategory === 'burgers' ? 'burgers, toppings...' : 'coffees, shakes, mojitos...'}`}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-full border border-[#E8D8C6] bg-white focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
            />
          </div>

          {/* Veg / Non-Veg / All Dietary Filter */}
          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <button
              onClick={() => onDietaryFilterChange('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                dietaryFilter === 'all'
                  ? 'bg-[#2F2622] text-white'
                  : 'bg-white border border-[#E8D8C6] text-[#3B312C]/80 hover:bg-stone-100'
              }`}
            >
              All
            </button>
            <button
              onClick={() => onDietaryFilterChange('veg')}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                dietaryFilter === 'veg'
                  ? 'bg-[#009767] text-white shadow-2xs'
                  : 'bg-white border border-[#E8D8C6] text-[#009767] hover:bg-emerald-50'
              }`}
            >
              <div className="w-2.5 h-2.5 rounded-xs border border-current flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-current" />
              </div>
              <span>Veg</span>
            </button>
            <button
              onClick={() => onDietaryFilterChange('non-veg')}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                dietaryFilter === 'non-veg'
                  ? 'bg-[#E70044] text-white shadow-2xs'
                  : 'bg-white border border-[#E8D8C6] text-[#E70044] hover:bg-rose-50'
              }`}
            >
              <div className="w-2.5 h-2.5 rounded-xs border border-current flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-current" />
              </div>
              <span>Non-Veg</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
