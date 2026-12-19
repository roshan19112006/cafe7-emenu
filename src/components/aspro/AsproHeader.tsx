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
    <header className="fixed top-0 inset-x-0 z-40 bg-[#FCF7EC] text-[#3D2A15] shadow-2xs h-12 border-b border-[#E8D5B7]">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-3.5 sm:px-6">
        {/* Left: Circular Warm Gold Hamburger + Brand Lockup */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDrawer}
            className="w-9 h-9 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] flex items-center justify-center text-[#5B3A12] transition-colors cursor-pointer"
            aria-label="Toggle navigation drawer"
          >
            {isDrawerOpen ? (
              <X className="w-4 h-4 text-[#5B3A12]" />
            ) : (
              <div className="flex flex-col gap-1 w-4">
                <span className="h-0.5 w-full bg-[#5B3A12] rounded-full" />
                <span className="h-0.5 w-full bg-[#9A5C08] rounded-full" />
                <span className="h-0.5 w-3/4 bg-[#5B3A12] rounded-full" />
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
            <span className="font-serif font-bold text-lg tracking-[0.18em] text-[#9A5C08] leading-none">
              CAFÉ 7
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
            <span className="font-serif font-bold text-lg tracking-[0.18em] text-[#9A5C08] leading-none">
              CAFÉ 7
            </span>
          </div>

          {onQuickSelectMenu && (
            <nav className="hidden md:flex items-center gap-1.5 bg-[#F5EBDA] p-1 rounded-full border border-[#E8D5B7]">
              <button
                type="button"
                onClick={() => onQuickSelectMenu('savories')}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategoryType !== 'beverages' && activeCategoryType !== 'desserts'
                    ? 'bg-[#C47709] text-white shadow-2xs'
                    : 'text-[#6F583D] hover:text-[#9A5C08]'
                }`}
              >
                Food
              </button>
              <button
                type="button"
                onClick={() => onQuickSelectMenu('beverages')}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategoryType === 'beverages'
                    ? 'bg-[#C47709] text-white shadow-2xs'
                    : 'text-[#6F583D] hover:text-[#9A5C08]'
                }`}
              >
                Beverages
              </button>
              <button
                type="button"
                onClick={() => onQuickSelectMenu('desserts')}
                className={`px-4 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategoryType === 'desserts'
                    ? 'bg-[#C47709] text-white shadow-2xs'
                    : 'text-[#6F583D] hover:text-[#9A5C08]'
                }`}
              >
                Desserts
              </button>
            </nav>
          )}
        </div>

        {/* Right: Circular Warm Gold Cart Icon */}
        <div className="flex items-center">
          <button
            onClick={onOpenCart}
            className="relative h-9 px-2.5 md:px-3.5 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] flex items-center justify-center gap-2 text-[#5B3A12] transition-colors cursor-pointer"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#9A5C08]" />
            <span className="hidden md:inline text-xs font-semibold text-[#5B3A12]">Cart</span>
            {totalItemCount > 0 && (
              <span
                id="cartCount"
                className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#C47709] text-[10px] font-bold text-white flex items-center justify-center"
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
