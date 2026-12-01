'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Coffee, ChevronRight, X } from 'lucide-react';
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
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Dark Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity"
        />

        {/* Aspro Style Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-[360px] z-10 pt-8"
        >
          {/* 1. Floating Pill Header (Aspro Signature Overlapping Pill) */}
          <div className="absolute top-0 inset-x-0 flex justify-center z-20">
            <div className="bg-white border-2 border-[#A97A55] text-[#2F2622] rounded-full px-8 py-2.5 shadow-xl font-bold font-serif text-sm tracking-wider uppercase flex items-center gap-2">
              <span>Select Menu</span>
            </div>
          </div>

          {/* 2. Card Body */}
          <div className="bg-white rounded-2xl border border-[#E8D8C6] shadow-2xl pt-8 pb-5 px-5">
            <p className="text-center text-xs text-[#3B312C]/75 mb-4 mt-2">
              Welcome to <strong className="text-[#2F2622] font-serif">Cafe 7</strong> — choose a menu to start browsing:
            </p>

            {/* ONLY TWO OPTIONS: SAVORIES & BEVERAGES */}
            <div className="divide-y divide-[#E8D8C6]">
              {/* Option 1: SAVORIES */}
              <button
                type="button"
                onClick={() => onSelect('savories')}
                className="w-full py-4 px-3 flex items-center justify-between text-left hover:bg-[#F4EEE7] rounded-xl transition cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#2F2622] text-[#D2B08A] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold font-serif text-[#2F2622] group-hover:text-[#A97A55] transition-colors">
                      Savories
                    </h4>
                    <p className="text-[11px] text-stone-500">
                      Burgers, Wraps, Appetizers, Wings, Fries & Combos
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-[#A97A55] group-hover:translate-x-0.5 transition-all" />
              </button>

              {/* Option 2: BEVERAGES */}
              <button
                type="button"
                onClick={() => onSelect('beverages')}
                className="w-full py-4 px-3 flex items-center justify-between text-left hover:bg-[#F4EEE7] rounded-xl transition cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#A97A55] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold font-serif text-[#2F2622] group-hover:text-[#A97A55] transition-colors">
                      Beverages
                    </h4>
                    <p className="text-[11px] text-stone-500">
                      Hot & iced coffee, shakes, mojitos & coolers
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-[#A97A55] group-hover:translate-x-0.5 transition-all" />
              </button>
            </div>

            {/* Footer Close */}
            <div className="mt-5 pt-3 border-t border-[#E8D8C6] flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-1.5 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] text-xs font-semibold transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
