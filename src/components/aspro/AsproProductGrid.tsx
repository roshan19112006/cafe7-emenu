'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { ArrowLeft, Plus, Search, Flame } from 'lucide-react';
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
  allCategories,
  activeCategoryId,
  onSwitchCategory,
}) => {
  const { addToCart, items } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [dietary, setDietary] = useState<'all' | 'veg' | 'non-veg'>('all');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter(p => {
      if (dietary === 'veg' && !p.isVeg) return false;
      if (dietary === 'non-veg' && p.isVeg) return false;
      if (q) {
        return p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q);
      }
      return true;
    });
  }, [products, dietary, searchQuery]);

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
      {/* Aspro Sticky Sub-Header */}
      <div className="sticky top-12 z-20 bg-white border-b border-[#E8D8C6] shadow-2xs">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onBackToCategories}
            className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to categories"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-sm sm:text-lg font-bold font-serif text-[#2F2622] truncate max-w-[240px] sm:max-w-md">
            {categoryTitle}
          </h2>

          <span className="text-[11px] sm:text-xs text-stone-500 font-semibold">
            {filtered.length} {filtered.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>
      </div>

      {/* Search & Dietary Filter */}
      <div className="bg-[#FAF8F4] border-b border-[#E8D8C6]/60">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-3 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="relative sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#A97A55]" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search items..."
                className="w-full pl-8 pr-3 py-1.5 text-xs sm:text-sm rounded-full border border-[#E8D8C6] bg-white focus:outline-none focus:ring-1 focus:ring-[#A97A55] text-[#2F2622]"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setDietary('all')}
                className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                  dietary === 'all'
                    ? 'bg-[#2F2622] text-white'
                    : 'bg-white border border-[#E8D8C6] text-stone-600'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setDietary('veg')}
                className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                  dietary === 'veg'
                    ? 'bg-[#009767] text-white'
                    : 'bg-white border border-[#E8D8C6] text-[#009767]'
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
                    : 'bg-white border border-[#E8D8C6] text-[#E70044]'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span>Non-Veg</span>
              </button>
            </div>
          </div>

          {/* Aspro Horizontal Category Selector Pills */}
          {allCategories && allCategories.length > 1 && onSwitchCategory && (
            <div className="pt-0.5 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {allCategories.map(cat => {
                const isActive = activeCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => onSwitchCategory(cat.id)}
                    className={`shrink-0 px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#A97A55] text-white shadow-xs font-semibold'
                        : 'bg-white border border-[#E8D8C6] text-[#2F2622] hover:bg-[#F4EEE7]'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          )}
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
              className="group bg-white rounded-xl border border-[#E8D8C6] overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-150 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Full-bleed Thumbnail */}
                <div className="relative w-full h-28 sm:h-36 lg:h-40 bg-[#F4EEE7] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                    onError={(e: any) => {
                      e.target.src = product.category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/hero_burger.webp';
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
                      <span className="bg-[#A97A55] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-2xs uppercase">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Name & Description */}
                <div className="p-2.5">
                  <h4 className="text-xs sm:text-sm font-bold text-[#2F2622] leading-snug line-clamp-2 group-hover:text-[#A97A55] transition-colors">
                    {product.name}
                  </h4>
                  <p className="mt-1 text-[11px] text-stone-500 line-clamp-2 leading-tight">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Card Footer: Price (Left) & Plus Button (Right) */}
              <div className="px-2.5 pb-2.5 pt-1 flex items-center justify-between border-t border-[#E8D8C6]/50">
                <span className="text-sm font-bold font-serif text-[#A97A55]">
                  ₹{product.price}
                </span>

                <button
                  type="button"
                  onClick={e => handleQuickAdd(e, product)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all shadow-2xs cursor-pointer ${
                    qtyInCart > 0
                      ? 'bg-[#009767] text-white ring-2 ring-emerald-200'
                      : 'bg-[#2F2622] text-white hover:bg-[#A97A55]'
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
