'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { ArrowLeft, Plus } from 'lucide-react';
import { MenuItem } from '@/types/cafe7';
import { useCart } from '@/context/CartContext';

interface AsproProductGridProps {
  categoryTitle: string;
  products: MenuItem[];
  onSelectProduct: (product: MenuItem) => void;
  onBackToCategories: () => void;
  allCategories?: { id: string; name: string }[];
  activeCategoryId?: string;
  onSwitchCategory?: (subcategoryId: string) => void;
}

export const AsproProductGrid: React.FC<AsproProductGridProps> = ({
  categoryTitle,
  products,
  onSelectProduct,
  onBackToCategories,
}) => {
  const { addToCart, items } = useCart();
  const [dietary, setDietary] = useState<'all' | 'veg' | 'non-veg'>('all');

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (dietary === 'veg' && !p.isVeg) return false;
      if (dietary === 'non-veg' && p.isVeg) return false;
      return true;
    });
  }, [products, dietary]);

  const cartQtyMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of items) {
      map[item.product.id] = (map[item.product.id] || 0) + item.quantity;
    }
    return map;
  }, [items]);

  const handleQuickAdd = (e: React.MouseEvent, product: MenuItem) => {
    e.stopPropagation();
    // If product has customization options (add-ons or sizes), open detail view
    if (product.customizationGroups && product.customizationGroups.length > 0) {
      onSelectProduct(product);
    } else {
      addToCart(product, 1, []);
    }
  };

  return (
    <div className="pb-24">
      {/* Sticky Sub-Header */}
      <div className="sticky top-12 z-20 bg-[#FCF7EC] border-b border-[#E8D5B7] shadow-2xs">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onBackToCategories}
            className="w-8 h-8 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] text-[#5B3A12] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to categories"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-sm sm:text-lg font-bold font-serif text-[#91540A] truncate max-w-[240px] sm:max-w-md">
            {categoryTitle}
          </h2>

          <span className="text-[11px] sm:text-xs text-[#7A6144] font-semibold">
            {filtered.length} {filtered.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>
      </div>

      {/* Dietary Filter */}
      <div className="bg-[#FAF4E8] border-b border-[#E8D5B7]/80">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center gap-1.5">
          <button
            onClick={() => setDietary('all')}
            className={`px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
              dietary === 'all'
                ? 'bg-[#C47709] text-white shadow-2xs'
                : 'bg-white border border-[#E8D5B7] text-[#5B3A12] hover:bg-[#F6EDE0]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setDietary('veg')}
            className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
              dietary === 'veg'
                ? 'bg-[#009767] text-white'
                : 'bg-white border border-[#E8D5B7] text-[#009767]'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            <span>Veg</span>
          </button>
          <button
            onClick={() => setDietary('non-veg')}
            className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
              dietary === 'non-veg'
                ? 'bg-[#E70044] text-white'
                : 'bg-white border border-[#E8D5B7] text-[#E70044]'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            <span>Non-Veg</span>
          </button>
        </div>
      </div>

      {/* Responsive Product Grid (2 cols phone, 3 cols tablet, 4 cols desktop) */}
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-3.5 sm:pt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {filtered.map(product => {
          const qtyInCart = cartQtyMap[product.id] || 0;

          return (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group bg-white rounded-xl border border-[#E8D5B7] overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-150 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Clean Uncropped Studio Thumbnail */}
                <div className="relative w-full h-32 sm:h-40 lg:h-44 bg-white overflow-hidden border-b border-[#E8D5B7]/40">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-contain p-1.5"
                    onError={(e: any) => {
                      e.target.src = product.category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/items/classic-big-crunch-burger.webp';
                    }}
                  />

                  {/* Veg/Non-Veg Badge */}
                  <div className="absolute top-2 left-2 bg-white p-1 rounded-sm shadow-2xs border border-stone-200">
                    {product.isVeg ? (
                      <div className="w-3 h-3 rounded-xs border border-[#009767] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#009767]" />
                      </div>
                    ) : (
                      <div className="w-3 h-3 rounded-xs border border-[#E70044] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#E70044]" />
                      </div>
                    )}
                  </div>

                  {product.badge && (
                    <div className="absolute top-2 right-2">
                      <span className="bg-[#F3DDB9] text-[#9A5C08] border border-[#E4C89A] text-[9px] font-bold px-2 py-0.5 rounded-full shadow-2xs uppercase">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Name & Description */}
                <div className="p-2.5">
                  <h4 className="text-xs sm:text-sm font-bold text-[#3D2A15] leading-snug line-clamp-2 group-hover:text-[#C47709] transition-colors">
                    {product.name}
                  </h4>
                  <p className="mt-1 text-[11px] text-[#7A6144] line-clamp-2 leading-tight">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Card Footer: Price (Left) & Plus Button (Right) */}
              <div className="px-2.5 pb-2.5 pt-1.5 flex items-center justify-between border-t border-[#E8D5B7]/60">
                <span className="text-[11px] font-medium font-sans text-[#9A5C08]">
                  ₹{product.price}
                </span>

                <button
                  type="button"
                  onClick={e => handleQuickAdd(e, product)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all shadow-2xs cursor-pointer ${
                    qtyInCart > 0
                      ? 'bg-[#009767] text-white ring-2 ring-emerald-200'
                      : 'bg-[#C47709] text-white hover:bg-[#A66206]'
                  }`}
                  aria-label="Add item"
                >
                  {qtyInCart > 0 ? (
                    <span className="font-bold">{qtyInCart}</span>
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
