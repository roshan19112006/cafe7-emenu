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
      {/* Sticky Sub-Header */}
      <div className="sticky top-12 z-20 bg-[#FCF7EC] border-b border-[#E8D5B7] shadow-2xs">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onBackToMenuSelect}
            className="w-8 h-8 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] text-[#5B3A12] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to menu selection"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-base sm:text-lg font-bold font-serif text-[#91540A] capitalize">
            {categoryType === 'beverages'
              ? 'Beverages Menu'
              : categoryType === 'desserts'
              ? 'Desserts Menu'
              : 'Food Menu'}
          </h2>

          <div className="w-8" /> {/* Placeholder balance */}
        </div>
      </div>

      {/* Warm Champagne & Gold Hero Category Banner (matching cafe7 theme) */}
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-3.5 sm:pt-5 pb-3.5">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FAF3E6] to-[#F3E6D0] text-[#3D2A15] p-4 sm:p-6 shadow-xs border border-[#E8D5B7]">
          <div className="relative z-10">
            <span className="inline-block text-[10px] sm:text-xs uppercase font-bold tracking-wider bg-[#F3DDB9] text-[#A15E06] px-2.5 py-0.5 rounded-full border border-[#E4C89A]">
              Cafe 7 Artisan Selection
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#91540A] mt-1.5 leading-tight">
              {categoryType === 'beverages'
                ? 'Specialty Coffee & Artisan Drinks'
                : categoryType === 'desserts'
                ? 'Ice Cream Delights, Brownies & Cheesecakes'
                : 'Handcrafted Burgers, Wraps & Bites'}
            </h3>
            <p className="text-[11px] sm:text-xs text-[#6F583D] mt-1">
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
            className="group bg-white rounded-xl border border-[#E8D5B7] overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-150 cursor-pointer flex flex-col justify-between"
          >
            {/* Clean Uncropped Studio Category Image */}
            <div className="relative w-full h-32 sm:h-40 lg:h-44 bg-white overflow-hidden border-b border-[#E8D5B7]/50">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-contain p-1.5"
                onError={(e: any) => {
                  e.target.src =
                    categoryType === 'beverages'
                      ? '/images/items/spanish-latte.webp'
                      : categoryType === 'desserts'
                      ? '/images/items/dessert-affogato.webp'
                      : '/images/items/classic-big-crunch-burger.webp';
                }}
              />
            </div>

            {/* Category Title & Item Count */}
            <div className="p-2.5 sm:p-3.5 bg-white">
              <h4 className="text-xs sm:text-sm font-bold font-serif text-[#5B3A12] leading-tight line-clamp-1 group-hover:text-[#C47709] transition-colors">
                {cat.name}
              </h4>
              <span className="text-[10px] sm:text-xs text-[#7A6144] mt-0.5 block font-medium">
                {cat.count} {cat.count === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
