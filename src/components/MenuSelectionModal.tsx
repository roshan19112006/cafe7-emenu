'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Utensils, Coffee, ArrowRight } from 'lucide-react';
import { MenuCategoryType } from '@/types/cafe7';

interface MenuSelectionModalProps {
  isOpen: boolean;
  onSelect: (category: MenuCategoryType) => void;
  onClose?: () => void;
  selectedCategory?: MenuCategoryType;
}

export const MenuSelectionModal: React.FC<MenuSelectionModalProps> = ({
  isOpen,
  onSelect,
  onClose,
  selectedCategory,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Dark transparent background overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#14100E]/80 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-xl bg-[#FAF8F4] rounded-3xl border border-[#E8D8C6] shadow-2xl overflow-hidden z-10"
        >
          {/* Decorative Top Accent Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-[#A97A55] via-[#D2B08A] to-[#8E643F]" />

          <div className="p-6 sm:p-8">
            {/* Header / Branding */}
            <div className="text-center mb-7">
              <div className="flex justify-center mb-3">
                <div className="relative w-28 h-12">
                  <Image
                    src="/images/cafe7-logo.webp"
                    alt="Cafe 7 Logo"
                    fill
                    className="object-contain"
                    priority
                    onError={(e: any) => {
                      // Fallback to text if webp isn't found
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE7] border border-[#E8D8C6] text-[#A97A55] text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D2B08A]" />
                <span>Artisan Dining Experience</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#2F2622] tracking-tight">
                SELECT MENU
              </h2>
              <p className="text-xs sm:text-sm text-[#3B312C]/75 mt-1.5 max-w-md mx-auto">
                Welcome to Cafe 7. Please select what you would like to explore today.
              </p>
            </div>

            {/* TWO OPTIONS ONLY: BURGERS & BEVERAGES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* 1. BURGERS CARD */}
              <motion.button
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect('burgers')}
                className={`group relative text-left rounded-2xl overflow-hidden border-2 transition-all p-5 flex flex-col justify-between h-56 sm:h-64 cursor-pointer shadow-md ${
                  selectedCategory === 'burgers'
                    ? 'border-[#A97A55] bg-white ring-4 ring-[#A97A55]/15'
                    : 'border-[#E8D8C6] bg-white hover:border-[#A97A55] hover:shadow-xl'
                }`}
              >
                {/* Background image & gradient overlay */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src="/images/hero_burger.webp"
                    alt="Cafe 7 Burgers"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2F2622] via-[#2F2622]/80 to-[#2F2622]/40" />
                </div>

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#2F2622] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    <Utensils className="w-3 h-3 text-[#A97A55]" />
                    Option 1
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#A97A55] text-white flex items-center justify-center text-xs font-bold shadow-md group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 text-white">
                  <h3 className="text-xl sm:text-2xl font-bold font-serif tracking-tight text-white group-hover:text-[#D2B08A] transition-colors">
                    BURGERS
                  </h3>
                  <p className="text-xs text-stone-200 mt-1 line-clamp-2 leading-relaxed">
                    Crunchy chicken fillets, flame-grilled breasts & artisanal veg brioche burgers.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#D2B08A]">
                    <span>Explore Burgers Menu</span>
                    <span>→</span>
                  </div>
                </div>
              </motion.button>

              {/* 2. BEVERAGES CARD */}
              <motion.button
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect('beverages')}
                className={`group relative text-left rounded-2xl overflow-hidden border-2 transition-all p-5 flex flex-col justify-between h-56 sm:h-64 cursor-pointer shadow-md ${
                  selectedCategory === 'beverages'
                    ? 'border-[#A97A55] bg-white ring-4 ring-[#A97A55]/15'
                    : 'border-[#E8D8C6] bg-white hover:border-[#A97A55] hover:shadow-xl'
                }`}
              >
                {/* Background image & gradient overlay */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src="/images/items/spanish-velvet-ice-latte.webp"
                    alt="Cafe 7 Beverages"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    onError={(e: any) => {
                      e.target.src = '/images/items/latte.webp';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2F2622] via-[#2F2622]/80 to-[#2F2622]/40" />
                </div>

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#2F2622] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    <Coffee className="w-3 h-3 text-[#A97A55]" />
                    Option 2
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#A97A55] text-white flex items-center justify-center text-xs font-bold shadow-md group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 text-white">
                  <h3 className="text-xl sm:text-2xl font-bold font-serif tracking-tight text-white group-hover:text-[#D2B08A] transition-colors">
                    BEVERAGES
                  </h3>
                  <p className="text-xs text-stone-200 mt-1 line-clamp-2 leading-relaxed">
                    Artisan hot & cold coffees, thick milkshakes, mojitos, iced teas and fizzy coolers.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#D2B08A]">
                    <span>Explore Beverages Menu</span>
                    <span>→</span>
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Note / Guarantee */}
            <div className="mt-6 pt-5 border-t border-[#E8D8C6]/80 flex items-center justify-between text-xs text-[#3B312C]/70">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#009767]" />
                Freshly Prepared To Order
              </span>
              <span>100% Shared Cart & Fast Checkout</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
