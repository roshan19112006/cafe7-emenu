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
    isRadio: boolean,
    isRequired?: boolean
  ) => {
    setSelectedOptions(prev => {
      const isAlready = prev.some(o => o.groupId === groupId && o.optionId === optionId);
      if (isRadio) {
        if (isAlready && !isRequired) {
          return prev.filter(o => o.groupId !== groupId);
        }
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
    <div className="pb-36 md:pb-10">
      {/* Sticky Sub-Header */}
      <div className="sticky top-12 z-20 bg-[#FCF7EC] border-b border-[#E8D5B7] shadow-2xs">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onBackToGrid}
            className="w-8 h-8 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] text-[#5B3A12] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to items list"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-sm sm:text-base font-bold font-serif text-[#91540A] truncate max-w-[240px] sm:max-w-md">
            {product.subCategory}
          </h2>

          <div className="w-8" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4 sm:p-6 md:grid md:grid-cols-12 md:gap-8 md:items-start space-y-4 md:space-y-0">
        {/* Large Hero Image (Sticky Left Column on Desktop) */}
        <div className="md:col-span-5 md:sticky md:top-28">
          <div className="relative w-full h-60 sm:h-72 md:h-[360px] rounded-2xl overflow-hidden bg-white shadow-md border border-[#E8D5B7]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-contain p-2"
              onError={(e: any) => {
                e.target.src = product.category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/items/classic-big-crunch-burger.webp';
              }}
            />

            <div className="absolute top-3 left-3 bg-white p-1 rounded-md shadow-xs border border-stone-200">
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
        </div>

        {/* Right Column Details & Customization */}
        <div className="md:col-span-7 space-y-4">
          {/* Title & Description */}
          <div className="text-center md:text-left">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-[#91540A]">
              {product.name}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6F583D] leading-relaxed max-w-sm md:max-w-none mx-auto md:mx-0">
              {product.description}
            </p>
          </div>

          {/* Quantity Stepper & Price Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center md:justify-between gap-3 my-3">
            <div className="flex justify-center md:justify-start">
              <div className="inline-flex items-center bg-[#F6EDE0] border border-[#E8D5B7] rounded-full p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full bg-[#C47709] hover:bg-[#A66206] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-12 text-center text-base font-bold text-[#3D2A15]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-8 h-8 rounded-full bg-[#C47709] hover:bg-[#A66206] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#E8D5B7] rounded-xl px-4 py-1.5 text-center sm:text-right w-full max-w-xs sm:w-auto mx-auto sm:mx-0 shadow-xs">
              <span className="text-[9px] uppercase font-semibold text-[#9A7F5E] tracking-wider block">Price</span>
              <span className="text-sm sm:text-base font-semibold font-sans text-[#9A5C08]">
                ₹{totalPrice}
              </span>
            </div>
          </div>

        {/* Customizations / Pill Chips */}
        {product.customizationGroups && product.customizationGroups.length > 0 && (
          <div className="space-y-4 pt-2">
            {product.customizationGroups.map(grp => {
              const isRadio = grp.required || grp.maxSelect === 1;

              return (
                <div key={grp.id} className="bg-white rounded-xl border border-[#E8D5B7] p-3.5 shadow-2xs">
                  <div className="flex justify-between items-center mb-2.5">
                    <h4 className="text-xs font-bold text-[#91540A] uppercase tracking-wide">
                      {grp.name}
                    </h4>
                    {grp.required && (
                      <span className="text-[9px] font-bold text-[#A15E06] uppercase bg-[#F3DDB9] px-2 py-0.5 rounded-full">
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
                              isRadio,
                              grp.required
                            )
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                            isSelected
                              ? 'bg-[#C47709] text-white shadow-xs scale-102'
                              : 'bg-[#F6EDE0] border border-[#E8D5B7] text-[#3D2A15] hover:bg-[#EBDCB8]'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          <span>{opt.name}</span>
                          {opt.price > 0 && (
                            <span className="text-[10px] opacity-85 font-sans">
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

        {/* Comments Input */}
        <div className="bg-white rounded-xl border border-[#E8D5B7] p-3.5 shadow-2xs">
          <label className="block text-xs font-bold text-[#91540A] mb-1.5">
            Special Instructions / Comments
          </label>
          <textarea
            value={comments}
            onChange={e => setComments(e.target.value)}
            placeholder="Add note for chef (e.g. less spicy, extra napkins)..."
            rows={2}
            className="w-full text-xs p-2.5 rounded-lg border border-[#E8D5B7] focus:outline-none focus:ring-1 focus:ring-[#C47709] text-[#3D2A15]"
          />
        </div>

        {/* Add to Cart CTA */}
        <button
          type="button"
          onClick={handleAddToCart}
          className={`w-full py-3.5 px-6 rounded-full font-bold text-sm text-white shadow-lg transition-all flex items-center justify-between cursor-pointer ${
            isAdded
              ? 'bg-[#009767]'
              : 'bg-[#C47709] hover:bg-[#A66206]'
          }`}
        >
          <span>{isAdded ? 'Added to Cart!' : 'Add to Order'}</span>
          <span className="font-sans font-semibold text-xs sm:text-sm tracking-wide text-[#FFF4DE]">
            ₹{totalPrice}
          </span>
        </button>
        </div>
      </div>

      {/* Bottom Sibling Carousel (Warm Champagne Cream Theme) */}
      <div className="fixed bottom-0 inset-x-0 z-30 md:static md:z-auto md:max-w-5xl md:mx-auto md:px-6 md:mt-4">
        <div className="bg-[#FCF7EC] text-[#3D2A15] border-t border-[#E8D5B7] md:rounded-2xl md:border p-2 sm:p-3 shadow-lg md:shadow-xs">
          <div className="max-w-5xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A5C08] px-2 block mb-1">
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
                className={`flex-shrink-0 w-24 rounded-lg overflow-hidden border text-left transition cursor-pointer bg-white ${
                  isCurrent
                    ? 'border-[#C47709] ring-2 ring-[#C47709]/30'
                    : 'border-[#E8D5B7] hover:border-[#C47709]'
                }`}
              >
                <div className="relative w-full h-14 bg-white">
                  <Image
                    src={sib.image}
                    alt={sib.name}
                    fill
                    className="object-contain p-0.5"
                    onError={(e: any) => {
                      e.target.src = sib.category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/items/classic-big-crunch-burger.webp';
                    }}
                  />
                </div>
                <div className="p-1 bg-white">
                  <p className="text-[10px] font-bold text-[#3D2A15] truncate">{sib.name}</p>
                  <p className="text-[9px] text-[#C47709] font-sans font-bold">₹{sib.price}</p>
                </div>
              </button>
            );
          })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
