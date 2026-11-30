'use client';

import React from 'react';
import Image from 'next/image';
import { Plus, Minus, Flame, Sparkles } from 'lucide-react';
import { MenuItem } from '@/types/cafe7';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: MenuItem;
  onOpenDetails: (product: MenuItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetails }) => {
  const { items, updateQuantity, addToCart } = useCart();

  // Find all cart entries for this product (could have different customizations)
  const cartEntries = items.filter(i => i.product.id === product.id);
  const totalQuantityInCart = cartEntries.reduce((sum, i) => sum + i.quantity, 0);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // If product has required customizations or options, always open modal for accurate choices
    if (product.customizationGroups && product.customizationGroups.length > 0) {
      onOpenDetails(product);
    } else {
      addToCart(product, 1, []);
    }
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartEntries.length === 1) {
      updateQuantity(cartEntries[0].cartItemId, -1);
    } else {
      // Multiple customized variants, open details modal or cart
      onOpenDetails(product);
    }
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartEntries.length === 1) {
      updateQuantity(cartEntries[0].cartItemId, 1);
    } else {
      onOpenDetails(product);
    }
  };

  return (
    <div
      onClick={() => onOpenDetails(product)}
      className="group relative flex flex-col justify-between bg-white rounded-2xl border border-[#E8D8C6] shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative w-full aspect-[4/3] bg-[#F4EEE7] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={(e: any) => {
            // Fallback placeholder if image not found
            e.target.src = product.category === 'burgers' ? '/images/hero_burger.webp' : '/images/items/latte.webp';
          }}
        />

        {/* Veg / Non-Veg Indicator Badge (Official Cafe 7 Styling) */}
        <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-xs p-1 rounded-md shadow-xs border border-stone-200">
          {product.isVeg ? (
            <div className="w-3.5 h-3.5 rounded-xs border-2 border-[#009767] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#009767]" />
            </div>
          ) : (
            <div className="w-3.5 h-3.5 rounded-xs border-2 border-[#E70044] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E70044]" />
            </div>
          )}
        </div>

        {/* Badges: Popular / Chef Special / Spicy */}
        <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-[#A97A55] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-xs">
              {product.badge}
            </span>
          )}
          {product.isSpicy && (
            <span className="rounded-full bg-rose-600/90 text-white px-2 py-0.5 text-[10px] font-semibold flex items-center gap-1 shadow-xs">
              <Flame className="w-2.5 h-2.5" />
              Spicy
            </span>
          )}
        </div>

        {/* Hover Hint */}
        <div className="absolute inset-x-0 bottom-0 py-1.5 bg-gradient-to-t from-black/60 to-transparent text-white text-[11px] text-center opacity-0 group-hover:opacity-100 transition-opacity">
          Click to customize
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm sm:text-base font-semibold text-[#2F2622] leading-snug group-hover:text-[#A97A55] transition-colors line-clamp-1">
              {product.name}
            </h4>
          </div>

          <p className="mt-1.5 text-xs text-[#3B312C]/75 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Button Footer */}
        <div className="mt-3 pt-3 border-t border-[#E8D8C6]/60 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-[#3B312C]/60 font-medium">Price</span>
            <span className="text-base sm:text-lg font-bold text-[#A97A55] font-serif">
              ₹{product.price}
            </span>
          </div>

          {totalQuantityInCart > 0 ? (
            <div className="flex items-center bg-[#2F2622] text-white rounded-full p-1 shadow-xs">
              <button
                onClick={handleDecrement}
                className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 text-xs font-bold text-white min-w-[24px] text-center">
                {totalQuantityInCart}
              </span>
              <button
                onClick={handleIncrement}
                className="w-7 h-7 rounded-full bg-[#A97A55] text-white hover:bg-[#8E643F] flex items-center justify-center transition cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleQuickAdd}
              className="px-3.5 py-1.5 rounded-full bg-[#F4EEE7] hover:bg-[#A97A55] text-[#2F2622] hover:text-white border border-[#E8D8C6] hover:border-[#A97A55] text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
