'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Check, Flame, MessageSquare } from 'lucide-react';
import { MenuItem, SelectedCustomization } from '@/types/cafe7';
import { useCart } from '@/context/CartContext';

interface ProductDetailModalProps {
  product: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedOptions, setSelectedOptions] = useState<SelectedCustomization[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Initialize defaults whenever product changes
  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSpecialInstructions('');
      setIsSuccess(false);

      // Auto-select required defaults (like Regular size)
      const initialSelections: SelectedCustomization[] = [];
      if (product.customizationGroups) {
        product.customizationGroups.forEach(grp => {
          if (grp.required && grp.options.length > 0) {
            initialSelections.push({
              groupId: grp.id,
              groupName: grp.name,
              optionId: grp.options[0].id,
              optionName: grp.options[0].name,
              price: grp.options[0].price,
            });
          }
        });
      }
      setSelectedOptions(initialSelections);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  // Toggle or select an option
  const handleOptionToggle = (
    groupId: string,
    groupName: string,
    optionId: string,
    optionName: string,
    price: number,
    isRadio: boolean
  ) => {
    setSelectedOptions(prev => {
      const existingInGroup = prev.filter(o => o.groupId === groupId);
      const isAlreadySelected = existingInGroup.some(o => o.optionId === optionId);

      if (isRadio) {
        // Replace selection in this group
        const withoutGroup = prev.filter(o => o.groupId !== groupId);
        return [
          ...withoutGroup,
          { groupId, groupName, optionId, optionName, price },
        ];
      } else {
        // Toggle checkbox
        if (isAlreadySelected) {
          return prev.filter(o => !(o.groupId === groupId && o.optionId === optionId));
        } else {
          return [
            ...prev,
            { groupId, groupName, optionId, optionName, price },
          ];
        }
      }
    });
  };

  // Dynamic price calculation
  const optionsPrice = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
  const unitPrice = product.price + optionsPrice;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOptions, specialInstructions);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
        {/* Dark Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#14100E]/75 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Sheet / Dialog */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-[#FAF8F4] rounded-t-3xl sm:rounded-3xl border border-[#E8D8C6] shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col"
        >
          {/* Close Button Floating */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center transition cursor-pointer backdrop-blur-xs shadow-md"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Scrollable Content Container */}
          <div className="overflow-y-auto flex-1">
            {/* Hero Image */}
            <div className="relative w-full h-56 sm:h-64 bg-[#F4EEE7]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-cover object-center"
                onError={(e: any) => {
                  e.target.src = product.category === 'burgers' ? '/images/hero_burger.webp' : '/images/items/latte.webp';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

              {/* Veg / Non-Veg & Badges */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="bg-white/95 backdrop-blur-xs p-1 rounded-md shadow-xs border border-stone-200">
                  {product.isVeg ? (
                    <div className="w-4 h-4 rounded-xs border-2 border-[#009767] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#009767]" />
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-xs border-2 border-[#E70044] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#E70044]" />
                    </div>
                  )}
                </div>

                {product.badge && (
                  <span className="rounded-full bg-[#A97A55] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-xs">
                    {product.badge}
                  </span>
                )}
                {product.isSpicy && (
                  <span className="rounded-full bg-rose-600 text-white px-2.5 py-1 text-xs font-semibold flex items-center gap-1 shadow-xs">
                    <Flame className="w-3 h-3" />
                    Spicy
                  </span>
                )}
              </div>
            </div>

            {/* Product Meta & Description */}
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#A97A55]">
                    {product.subCategory}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#2F2622] leading-snug">
                    {product.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs uppercase tracking-wider text-[#3B312C]/60 block font-medium">Base</span>
                  <span className="text-xl sm:text-2xl font-bold text-[#A97A55] font-sans whitespace-nowrap">
                    ₹{product.price}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 text-xs sm:text-sm text-[#3B312C]/80 leading-relaxed border-b border-[#E8D8C6] pb-4">
                {product.description}
              </p>

              {/* Customization Options */}
              {product.customizationGroups && product.customizationGroups.length > 0 && (
                <div className="mt-4 space-y-5">
                  {product.customizationGroups.map(grp => {
                    const isRadio = grp.required || grp.maxSelect === 1;

                    return (
                      <div key={grp.id} className="border-b border-[#E8D8C6]/60 pb-4">
                        <div className="flex items-center justify-between mb-2.5">
                          <h4 className="text-sm font-bold text-[#2F2622] tracking-wide">
                            {grp.name}
                          </h4>
                          {grp.required ? (
                            <span className="text-[10px] font-semibold text-[#A97A55] uppercase tracking-wider bg-[#A97A55]/10 px-2 py-0.5 rounded-full">
                              Required
                            </span>
                          ) : (
                            <span className="text-[10px] text-[#3B312C]/60 font-medium">
                              Optional
                            </span>
                          )}
                        </div>

                        <div className="space-y-2">
                          {grp.options.map(opt => {
                            const isSelected = selectedOptions.some(
                              o => o.groupId === grp.id && o.optionId === opt.id
                            );

                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                  handleOptionToggle(
                                    grp.id,
                                    grp.name,
                                    opt.id,
                                    opt.name,
                                    opt.price,
                                    isRadio
                                  )
                                }
                                className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${
                                  isSelected
                                    ? 'border-[#A97A55] bg-[#F4EEE7] text-[#2F2622] font-medium shadow-2xs'
                                    : 'border-[#E8D8C6] bg-white text-[#3B312C]/80 hover:border-[#A97A55]/50'
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <div
                                    className={`w-4 h-4 rounded-${isRadio ? 'full' : 'md'} border flex items-center justify-center transition-colors ${
                                      isSelected
                                        ? 'border-[#A97A55] bg-[#A97A55] text-white'
                                        : 'border-stone-300 bg-white'
                                    }`}
                                  >
                                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                  </div>
                                  <span>{opt.name}</span>
                                </div>
                                <span className="font-semibold text-[#A97A55]">
                                  {opt.price > 0 ? `+₹${opt.price}` : 'Free'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Special Instructions Input */}
              <div className="mt-4">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#2F2622] mb-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#A97A55]" />
                  <span>Special Cooking Instructions / Preferences</span>
                </label>
                <textarea
                  value={specialInstructions}
                  onChange={e => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Less spicy, dressing on the side, extra napkins..."
                  rows={2}
                  maxLength={180}
                  className="w-full text-xs sm:text-sm p-3 rounded-xl border border-[#E8D8C6] bg-white focus:outline-none focus:ring-2 focus:ring-[#A97A55] resize-none text-[#2F2622] placeholder:text-stone-400"
                />
              </div>
            </div>
          </div>

          {/* Footer Controls: Quantity & Dynamic Total Add to Cart */}
          <div className="p-4 sm:p-5 bg-white border-t border-[#E8D8C6] flex items-center gap-3 sm:gap-4 shadow-lg">
            {/* Quantity Selector */}
            <div className="flex items-center bg-[#F4EEE7] border border-[#E8D8C6] rounded-full p-1">
              <button
                type="button"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full bg-white hover:bg-stone-100 text-[#2F2622] flex items-center justify-center transition cursor-pointer shadow-2xs"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold text-[#2F2622]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(q => q + 1)}
                className="w-8 h-8 rounded-full bg-[#A97A55] hover:bg-[#8E643F] text-white flex items-center justify-center transition cursor-pointer shadow-2xs"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Dynamic Add to Cart Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex-1 py-3 px-5 rounded-full font-bold text-sm text-white flex items-center justify-between transition-all cursor-pointer shadow-md ${
                isSuccess
                  ? 'bg-[#009767]'
                  : 'bg-gradient-to-r from-[#2F2622] to-[#443833] hover:from-[#A97A55] hover:to-[#8E643F]'
              }`}
            >
              <span>{isSuccess ? 'Added to Order!' : 'Add to Cart'}</span>
              <span className="font-sans font-bold text-base tracking-wide text-[#D2B08A]">
                ₹{totalPrice}
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
