'use client';

import React from 'react';
import { Utensils, Coffee, ChevronRight } from 'lucide-react';
import { MenuCategoryType } from '@/types/cafe7';

interface AsproSelectMenuModalProps {
  isOpen: boolean;
  onSelect: (category: MenuCategoryType) => void;
  onClose: () => void;
}

export const AsproSelectMenuModal: React.FC<AsproSelectMenuModalProps> = ({
  isOpen,
  onSelect,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Backdrop (no heavy backdrop-blur for zero lag) */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/65 transition-opacity duration-150"
      />

      {/* Aspro Style Modal Dialog */}
      <div className="relative w-full max-w-[360px] z-10 pt-8 animate-in fade-in zoom-in-95 duration-150">
          {/* 1. Floating Pill Header */}
          <div className="absolute top-0 inset-x-0 flex justify-center z-20">
            <div className="bg-[#FCF7EC] border-2 border-[#C47709] text-[#91540A] rounded-full px-8 py-2.5 shadow-xl font-bold font-serif text-sm tracking-wider uppercase flex items-center gap-2">
              <span>Cafe 7 Menu</span>
            </div>
          </div>

          {/* 2. Card Body */}
          <div className="bg-[#FDFBF6] rounded-2xl border border-[#E8D5B7] shadow-2xl pt-8 pb-5 px-5">
            {/* ONLY TWO OPTIONS: FOOD & BEVERAGE */}
            <div className="divide-y divide-[#E8D5B7] mt-1">
              {/* Option 1: FOOD */}
              <button
                type="button"
                onClick={() => onSelect('savories')}
                className="w-full py-4 px-3 flex items-center justify-between text-left hover:bg-[#F6EDE0] rounded-xl transition cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F3DDB9] text-[#9A5C08] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform border border-[#E4C89A]">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold font-serif text-[#91540A] group-hover:text-[#C47709] transition-colors">
                    Food
                  </h4>
                </div>
                <ChevronRight className="w-5 h-5 text-[#A58964] group-hover:text-[#C47709] group-hover:translate-x-0.5 transition-all" />
              </button>

              {/* Option 2: BEVERAGE */}
              <button
                type="button"
                onClick={() => onSelect('beverages')}
                className="w-full py-4 px-3 flex items-center justify-between text-left hover:bg-[#F6EDE0] rounded-xl transition cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#C47709] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold font-serif text-[#91540A] group-hover:text-[#C47709] transition-colors">
                    Beverage
                  </h4>
                </div>
                <ChevronRight className="w-5 h-5 text-[#A58964] group-hover:text-[#C47709] group-hover:translate-x-0.5 transition-all" />
              </button>
            </div>

            {/* Footer Close */}
            <div className="mt-5 pt-3 border-t border-[#E8D5B7] flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-1.5 rounded-full bg-[#F3E7D2] hover:bg-[#E8D5B7] text-[#5B3A12] text-xs font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
      </div>
    </div>
  );
};
