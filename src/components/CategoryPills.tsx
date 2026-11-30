'use client';

import React from 'react';

interface Subcategory {
  id: string;
  name: string;
  count?: number;
}

interface CategoryPillsProps {
  subcategories: Subcategory[];
  activeSubcategory: string;
  onSelectSubcategory: (id: string) => void;
}

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  subcategories,
  activeSubcategory,
  onSelectSubcategory,
}) => {
  return (
    <div className="sticky top-[108px] sm:top-[115px] z-20 bg-[#FAF8F4]/90 backdrop-blur-md py-3 border-b border-[#E8D8C6]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 scroll-smooth">
          {subcategories.map(sub => {
            const isActive = activeSubcategory === sub.id;

            return (
              <button
                key={sub.id}
                onClick={() => onSelectSubcategory(sub.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                  isActive
                    ? 'bg-[#A97A55] text-white shadow-xs scale-102'
                    : 'bg-white border border-[#E8D8C6] text-[#3B312C]/80 hover:bg-[#F4EEE7] hover:text-[#2F2622]'
                }`}
              >
                <span>{sub.name}</span>
                {sub.count !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-white/25 text-white' : 'bg-[#F4EEE7] text-[#A97A55]'
                    }`}
                  >
                    {sub.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
