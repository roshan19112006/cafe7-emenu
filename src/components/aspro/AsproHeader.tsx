'use client';

import React from 'react';
import Image from 'next/image';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { MenuCategoryType } from '@/types/cafe7';

interface AsproHeaderProps {
  onToggleDrawer: () => void;
  isDrawerOpen: boolean;
  onOpenCart: () => void;
  onQuickSelectMenu?: (cat: MenuCategoryType) => void;
  activeCategoryType?: MenuCategoryType;
}

export const AsproHeader: React.FC<AsproHeaderProps> = ({
  onToggleDrawer,
  isDrawerOpen,
  onOpenCart,
  onQuickSelectMenu,
  activeCategoryType,
}) => {
  const { totalItemCount } = useCart();

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#FBF8F4] text-[#2F2622] shadow-2xs h-12 border-b border-[#E8D8C6]">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-3.5 sm:px-6">
        {/* Left: Hamburger Button (Mobile) + Brand Lockup (Desktop left / Mobile center) */}
        <div className="flex items-center gap-3">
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

          {/* Desktop Brand Lockup */}
          <div className="hidden md:flex items-center gap-2.5">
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
        </div>

        {/* Center: Official Cafe 7 Brand Logo (Mobile) / Quick Menu Tabs (Desktop) */}
        <div className="flex items-center">
          <div className="flex md:hidden items-center gap-2">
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

          {onQuickSelectMenu && (
            <nav className="hidden md:flex items-center gap-2 bg-[#F4EEE7] p-1 rounded-full border border-[#E8D8C6]">
              <button
                type="button"
                onClick={() => onQuickSelectMenu('savories')}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategoryType !== 'beverages'
                    ? 'bg-[#2F2622] text-white shadow-2xs'
                    : 'text-[#3B312C] hover:text-[#A97A55]'
                }`}
              >
                Savories
              </button>
              <button
                type="button"
                onClick={() => onQuickSelectMenu('beverages')}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategoryType === 'beverages'
                    ? 'bg-[#2F2622] text-white shadow-2xs'
                    : 'text-[#3B312C] hover:text-[#A97A55]'
                }`}
              >
                Beverages
              </button>
            </nav>
          )}
        </div>

        {/* Right: Cart Icon */}
        <div className="flex items-center">
          <button
            onClick={onOpenCart}
            className="relative h-9 px-2.5 md:px-3.5 rounded-full bg-[#F4EEE7] hover:bg-[#E8D8C6] border border-[#E8D8C6] flex items-center justify-center gap-2 text-[#2F2622] transition-colors cursor-pointer"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#A97A55]" />
            <span className="hidden md:inline text-xs font-semibold text-[#2F2622]">Cart</span>
            {totalItemCount > 0 && (
              <span
                id="cartCount"
                className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#E70044] text-[10px] font-bold text-white flex items-center justify-center"
              >
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
