'use client';

import React from 'react';
import Image from 'next/image';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface AsproHeaderProps {
  onToggleDrawer: () => void;
  isDrawerOpen: boolean;
  onOpenCart: () => void;
}

export const AsproHeader: React.FC<AsproHeaderProps> = ({
  onToggleDrawer,
  isDrawerOpen,
  onOpenCart,
}) => {
  const { totalItemCount, tableNumber } = useCart();

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#2F2622] text-white shadow-md max-w-[480px] mx-auto h-12 flex items-center justify-between px-3.5 border-b border-[#A97A55]/30">
      {/* Left: Hamburger Button */}
      <button
        onClick={onToggleDrawer}
        className="w-9 h-9 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition cursor-pointer"
        aria-label="Toggle navigation drawer"
      >
        {isDrawerOpen ? (
          <X className="w-5 h-5 text-[#D2B08A]" />
        ) : (
          <div className="flex flex-col gap-1 w-5">
            <span className="h-0.5 w-full bg-white rounded-full" />
            <span className="h-0.5 w-full bg-[#D2B08A] rounded-full" />
            <span className="h-0.5 w-3/4 bg-white rounded-full" />
          </div>
        )}
      </button>

      {/* Center: Brand Logo */}
      <div className="flex items-center gap-2">
        <div className="relative w-24 h-7">
          <Image
            src="/images/cafe7-logo.webp"
            alt="Cafe 7"
            fill
            className="object-contain"
            priority
            onError={(e: any) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      </div>

      {/* Right: Table Badge & Cart Icon */}
      <div className="flex items-center gap-2">
        {tableNumber && (
          <span className="text-[10px] font-bold uppercase tracking-wider bg-[#A97A55]/20 text-[#D2B08A] px-2 py-0.5 rounded-full border border-[#A97A55]/40">
            {tableNumber}
          </span>
        )}

        <button
          onClick={onOpenCart}
          className="relative w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer"
          aria-label="View Shopping Cart"
        >
          <ShoppingBag className="w-4 h-4 text-[#D2B08A]" />
          {totalItemCount > 0 && (
            <span
              id="cartCount"
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E70044] text-[10px] font-bold text-white flex items-center justify-center border border-white animate-scale-up"
            >
              {totalItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
