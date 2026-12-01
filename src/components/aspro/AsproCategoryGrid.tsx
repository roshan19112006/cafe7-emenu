'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowLeft, Search } from 'lucide-react';
import { MenuCategoryType } from '@/types/cafe7';

export interface AsproCategoryItem {
  id: string;
  name: string;
  image: string;
  count: number;
}

interface AsproCategoryGridProps {
  categoryType: MenuCategoryType;
  categories: AsproCategoryItem[];
  onSelectCategory: (subcategoryId: string) => void;
  onBackToMenuSelect: () => void;
}

export const AsproCategoryGrid: React.FC<AsproCategoryGridProps> = ({
  categoryType,
  categories,
  onSelectCategory,
  onBackToMenuSelect,
}) => {
  return (
    <div className="pb-20 animate-in fade-in duration-300">
      {/* Aspro Sticky Sub-Header */}
      <div className="sticky top-12 z-20 bg-white/95 backdrop-blur-xs border-b border-[#E8D8C6] px-4 py-2.5 flex items-center justify-between shadow-2xs">
        <button
          onClick={onBackToMenuSelect}
          className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition cursor-pointer"
          aria-label="Back to menu selection"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <h2 className="text-base font-bold font-serif text-[#2F2622] capitalize">
          {categoryType === 'beverages' ? 'Beverages Menu' : 'Savories Menu'}
        </h2>

        <div className="w-8" /> {/* Placeholder balance */}
      </div>

      {/* Hero Category Banner */}
      <div className="p-3.5">
        <div className="relative rounded-2xl overflow-hidden bg-[#2F2622] text-white p-4 shadow-sm border border-[#E8D8C6]">
          <div className="relative z-10">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#D2B08A]">
              Cafe 7 Artisan Categories
            </span>
            <h3 className="text-lg font-bold font-serif text-white mt-0.5">
              {categoryType === 'beverages' ? 'Explore Artisan Beverages' : 'Explore Handcrafted Savories'}
            </h3>
            <p className="text-[11px] text-stone-300 mt-1">
              Select a category below to browse items and customize your order.
            </p>
          </div>
        </div>
      </div>

      {/* Aspro 2-Column Category Grid */}
      <div className="px-3.5 grid grid-cols-2 gap-3">
        {categories.map(cat => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="group bg-white rounded-xl border border-[#E8D8C6] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer active:scale-97 flex flex-col justify-between"
          >
            {/* Full-bleed Category Image */}
            <div className="relative w-full h-28 bg-[#F4EEE7] overflow-hidden">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 480px) 50vw, 240px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e: any) => {
                  e.target.src = categoryType === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/hero_burger.webp';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
            </div>

            {/* Category Title & Item Count */}
            <div className="p-2.5 bg-white">
              <h4 className="text-xs sm:text-sm font-bold text-[#2F2622] leading-tight line-clamp-1 group-hover:text-[#A97A55] transition-colors">
                {cat.name}
              </h4>
              <span className="text-[10px] text-stone-500 mt-0.5 block font-medium">
                {cat.count} {cat.count === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
