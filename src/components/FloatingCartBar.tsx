'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const FloatingCartBar: React.FC = () => {
  const { totalItemCount, totalAmount, setIsCartDrawerOpen } = useCart();

  if (totalItemCount === 0) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-4 inset-x-0 z-40 px-4 sm:px-6 max-w-md mx-auto pointer-events-none">
        <motion.button
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsCartDrawerOpen(true)}
          className="pointer-events-auto w-full py-3.5 px-5 rounded-full bg-[#2F2622] hover:bg-[#1E1815] text-white shadow-2xl border border-[#A97A55]/40 flex items-center justify-between transition-all cursor-pointer group backdrop-blur-md"
        >
          {/* Left badge & count */}
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full bg-[#A97A55] flex items-center justify-center text-white shadow-xs">
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-[10px] font-bold text-white flex items-center justify-center border-2 border-[#2F2622]">
                {totalItemCount}
              </span>
            </div>
            <div className="text-left">
              <span className="block text-xs uppercase tracking-wider text-stone-300 font-medium">
                {totalItemCount} {totalItemCount === 1 ? 'Item' : 'Items'} Added
              </span>
              <span className="block text-sm font-bold font-serif text-[#D2B08A]">
                ₹{totalAmount.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Right action */}
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#D2B08A] transition-colors">
            <span>View Cart</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.button>
      </div>
    </AnimatePresence>
  );
};
