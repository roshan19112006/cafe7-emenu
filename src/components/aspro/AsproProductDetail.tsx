'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowLeft, Plus, Minus, Check, Flame } from 'lucide-react';
import { MenuItem, SelectedCustomization } from '@/types/cafe7';
import { useCart } from '@/context/CartContext';

interface AsproProductDetailProps {
  product: MenuItem;
  siblingProducts: MenuItem[];
  onSelectSibling: (product: MenuItem) => void;
  onBackToGrid: () => void;
}

export const AsproProductDetail: React.FC<AsproProductDetailProps> = ({
  product,
  siblingProducts,
  onSelectSibling,
  onBackToGrid,
}) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<SelectedCustomization[]>([]);
  const [comments, setComments] = useState('');
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setComments('');
    setIsAdded(false);

    // Auto-select required defaults
    const initial: SelectedCustomization[] = [];
    if (product.customizationGroups) {
      product.customizationGroups.forEach(grp => {
        if (grp.required && grp.options.length > 0) {
          initial.push({
            groupId: grp.id,
            groupName: grp.name,
            optionId: grp.options[0].id,
            optionName: grp.options[0].name,
            price: grp.options[0].price,
          });
        }
      });
    }
    setSelectedOptions(initial);
  }, [product]);

  const handleToggleOption = (
    groupId: string,
    groupName: string,
    optionId: string,
    optionName: string,
    price: number,
    isRadio: boolean
  ) => {
    setSelectedOptions(prev => {
      const isAlready = prev.some(o => o.groupId === groupId && o.optionId === optionId);
      if (isRadio) {
        return [
          ...prev.filter(o => o.groupId !== groupId),
          { groupId, groupName, optionId, optionName, price },
        ];
      } else {
        if (isAlready) {
          return prev.filter(o => !(o.groupId === groupId && o.optionId === optionId));
        } else {
          return [...prev, { groupId, groupName, optionId, optionName, price }];
        }
      }
    });
  };

  const optionsTotal = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
  const unitPrice = product.price + optionsTotal;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOptions, comments);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1200);
  };

  return (
    <div className="pb-36 animate-in fade-in duration-300">
      {/* Sticky Sub-Header */}
      <div className="sticky top-12 z-20 bg-white/95 backdrop-blur-xs border-b border-[#E8D8C6] px-4 py-2.5 flex items-center justify-between shadow-2xs">
        <button
          onClick={onBackToGrid}
          className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition cursor-pointer"
          aria-label="Back to items list"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <h2 className="text-sm font-bold font-serif text-[#2F2622] truncate max-w-[240px]">
          {product.subCategory}
        </h2>

        <div className="w-8" />
      </div>

      <div className="p-4 space-y-4">
        {/* Large Hero Image */}
        <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#F4EEE7] shadow-md border border-[#E8D8C6]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="object-cover"
            onError={(e: any) => {
              e.target.src = product.category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/hero_burger.webp';
            }}
          />

          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs p-1 rounded-md shadow-xs border border-stone-200">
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
        </div>

        {/* Title & Description */}
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#2F2622]">
            {product.name}
          </h2>
          <p className="mt-1.5 text-xs text-[#3B312C]/75 leading-relaxed max-w-sm mx-auto">
            {product.description}
          </p>
        </div>

        {/* Aspro Centered Quantity Stepper Pill */}
        <div className="flex justify-center my-3">
          <div className="inline-flex items-center bg-[#F4EEE7] border border-[#E8D8C6] rounded-full p-1 shadow-2xs">
            <button
              type="button"
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full bg-[#2F2622] hover:bg-[#A97A55] text-white flex items-center justify-center transition cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-12 text-center text-base font-bold text-[#2F2622]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(q => q + 1)}
              className="w-8 h-8 rounded-full bg-[#2F2622] hover:bg-[#A97A55] text-white flex items-center justify-center transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Aspro Centered Price Box */}
        <div className="bg-white border border-[#E8D8C6] rounded-xl p-3 text-center max-w-xs mx-auto shadow-xs">
          <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">Total Price</span>
          <span className="text-2xl font-bold font-serif text-[#A97A55]">
            ₹{totalPrice}
          </span>
        </div>

        {/* Aspro Customizations / Pill Chips */}
        {product.customizationGroups && product.customizationGroups.length > 0 && (
          <div className="space-y-4 pt-2">
            {product.customizationGroups.map(grp => {
              const isRadio = grp.required || grp.maxSelect === 1;

              return (
                <div key={grp.id} className="bg-white rounded-xl border border-[#E8D8C6] p-3.5 shadow-2xs">
                  <div className="flex justify-between items-center mb-2.5">
                    <h4 className="text-xs font-bold text-[#2F2622] uppercase tracking-wide">
                      {grp.name}
                    </h4>
                    {grp.required && (
                      <span className="text-[9px] font-bold text-[#A97A55] uppercase bg-[#A97A55]/10 px-2 py-0.5 rounded-full">
                        Required
                      </span>
                    )}
                  </div>

                  {/* Pill Chips */}
                  <div className="flex flex-wrap gap-2">
                    {grp.options.map(opt => {
                      const isSelected = selectedOptions.some(
                        o => o.groupId === grp.id && o.optionId === opt.id
                      );

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            handleToggleOption(
                              grp.id,
                              grp.name,
                              opt.id,
                              opt.name,
                              opt.price,
                              isRadio
                            )
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                            isSelected
                              ? 'bg-[#A97A55] text-white shadow-xs scale-102'
                              : 'bg-[#F4EEE7] border border-[#E8D8C6] text-[#3B312C] hover:bg-stone-200'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          <span>{opt.name}</span>
                          {opt.price > 0 && (
                            <span className="text-[10px] opacity-80 font-serif">
                              (+₹{opt.price})
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Aspro Comments Input */}
        <div className="bg-white rounded-xl border border-[#E8D8C6] p-3.5 shadow-2xs">
          <label className="block text-xs font-bold text-[#2F2622] mb-1.5">
            Special Instructions / Comments
          </label>
          <textarea
            value={comments}
            onChange={e => setComments(e.target.value)}
            placeholder="Add note for chef (e.g. less spicy, extra napkins)..."
            rows={2}
            className="w-full text-xs p-2.5 rounded-lg border border-[#E8D8C6] focus:outline-none focus:ring-1 focus:ring-[#A97A55] text-[#2F2622]"
          />
        </div>

        {/* Add to Cart CTA */}
        <button
          type="button"
          onClick={handleAddToCart}
          className={`w-full py-3.5 px-6 rounded-full font-bold text-sm text-white shadow-lg transition-all flex items-center justify-between cursor-pointer ${
            isAdded
              ? 'bg-[#009767]'
              : 'bg-gradient-to-r from-[#2F2622] to-[#443833] hover:from-[#A97A55] hover:to-[#8E643F]'
          }`}
        >
          <span>{isAdded ? 'Added to Cart!' : 'Add to Order'}</span>
          <span className="font-serif text-base tracking-wide text-[#D2B08A]">
            ₹{totalPrice}
          </span>
        </button>
      </div>

      {/* Aspro Signature Bottom Sibling Carousel */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-[#2F2622] text-white border-t border-[#A97A55]/30 max-w-[480px] mx-auto p-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D2B08A] px-2 block mb-1">
          More from this category:
        </span>
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-0.5">
          {siblingProducts.map(sib => {
            const isCurrent = sib.id === product.id;

            return (
              <button
                key={sib.id}
                type="button"
                onClick={() => onSelectSibling(sib)}
                className={`flex-shrink-0 w-24 rounded-lg overflow-hidden border text-left transition cursor-pointer ${
                  isCurrent
                    ? 'border-[#D2B08A] ring-2 ring-[#D2B08A]/40'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div className="relative w-full h-12 bg-stone-800">
                  <Image
                    src={sib.image}
                    alt={sib.name}
                    fill
                    className="object-cover"
                    onError={(e: any) => {
                      e.target.src = sib.category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/hero_burger.webp';
                    }}
                  />
                </div>
                <div className="p-1 bg-[#1E1815]">
                  <p className="text-[10px] font-bold text-white truncate">{sib.name}</p>
                  <p className="text-[9px] text-[#D2B08A] font-serif">₹{sib.price}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
