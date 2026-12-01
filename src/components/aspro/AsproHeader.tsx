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
  const { totalItemCount } = useCart();

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#FBF8F4] text-[#2F2622] shadow-2xs max-w-[480px] mx-auto h-12 flex items-center justify-between px-3.5 border-b border-[#E8D8C6]">
      {/* Left: Hamburger Button */}
      <button
        onClick={onToggleDrawer}
        className="w-9 h-9 rounded-lg flex items-center justify-center text-[#2F2622] hover:bg-[#F4EEE7] transition-colors cursor-pointer"
        aria-label="Toggle navigation drawer"
      >
        {isDrawerOpen ? (
          <X className="w-5 h-5 text-[#2F2622]" />
        ) : (
          <div className="flex flex-col gap-1 w-5">
            <span className="h-0.5 w-full bg-[#2F2622] rounded-full" />
            <span className="h-0.5 w-full bg-[#A97A55] rounded-full" />
            <span className="h-0.5 w-3/4 bg-[#2F2622] rounded-full" />
          </div>
        )}
      </button>

      {/* Center: Official Cafe 7 Brand Logo & Wordmark */}
      <div className="flex items-center gap-2">
        <div className="relative w-8 h-8 shrink-0">
          <Image
            src="/images/cafe7-logo.webp"
            alt="Cafe 7 Logo"
            fill
            className="object-contain"
            priority
            onError={(e: any) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
        <span className="font-serif font-semibold text-lg tracking-[0.2em] text-[#2F2622] leading-none">
          CAFE 7
        </span>
      </div>

      {/* Right: Cart Icon */}
      <div className="flex items-center">
        <button
          onClick={onOpenCart}
          className="relative w-9 h-9 rounded-full bg-[#F4EEE7] hover:bg-[#E8D8C6] border border-[#E8D8C6] flex items-center justify-center text-[#2F2622] transition-colors cursor-pointer"
          aria-label="View Shopping Cart"
        >
          <ShoppingBag className="w-4 h-4 text-[#A97A55]" />
          {totalItemCount > 0 && (
            <span
              id="cartCount"
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E70044] text-[10px] font-bold text-white flex items-center justify-center border border-white"
            >
              {totalItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
