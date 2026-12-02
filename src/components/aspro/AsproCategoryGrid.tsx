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
    <div className="pb-20">
      {/* Aspro Sticky Sub-Header */}
      <div className="sticky top-12 z-20 bg-white border-b border-[#E8D8C6] shadow-2xs">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onBackToMenuSelect}
            className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to menu selection"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-base sm:text-lg font-bold font-serif text-[#2F2622] capitalize">
            {categoryType === 'beverages' ? 'Beverages Menu' : 'Savories Menu'}
          </h2>

          <div className="w-8" /> {/* Placeholder balance */}
        </div>
      </div>

      {/* Hero Category Banner */}
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-3.5 sm:pt-5 pb-3.5">
        <div className="relative rounded-2xl overflow-hidden bg-[#2F2622] text-white p-4 sm:p-6 shadow-sm border border-[#E8D8C6]">
          <div className="relative z-10">
            <span className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-[#D2B08A]">
              Cafe 7 Artisan Categories
            </span>
            <h3 className="text-lg sm:text-2xl font-bold font-serif text-white mt-0.5">
              {categoryType === 'beverages' ? 'Explore Artisan Beverages' : 'Explore Handcrafted Savories'}
            </h3>
            <p className="text-[11px] sm:text-xs text-stone-300 mt-1">
              Select a category below to browse items and customize your order.
            </p>
          </div>
        </div>
      </div>

      {/* Responsive Category Grid (2 cols phone, 3 cols tablet, 4 cols desktop) */}
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {categories.map(cat => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="group bg-white rounded-xl border border-[#E8D8C6] overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-150 cursor-pointer flex flex-col justify-between"
          >
            {/* Full-bleed Category Image */}
            <div className="relative w-full h-28 sm:h-36 lg:h-40 bg-[#F4EEE7] overflow-hidden">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover"
                onError={(e: any) => {
                  e.target.src = categoryType === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/hero_burger.webp';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
            </div>

            {/* Category Title & Item Count */}
            <div className="p-2.5 sm:p-3.5 bg-white">
              <h4 className="text-xs sm:text-sm font-bold text-[#2F2622] leading-tight line-clamp-1 group-hover:text-[#A97A55] transition-colors">
                {cat.name}
              </h4>
              <span className="text-[10px] sm:text-xs text-stone-500 mt-0.5 block font-medium">
                {cat.count} {cat.count === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
