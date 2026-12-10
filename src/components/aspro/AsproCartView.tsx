'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, UtensilsCrossed, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface AsproCartViewProps {
  onBackToMenu: () => void;
  onProceedToCheckout: () => void;
}

export const AsproCartView: React.FC<AsproCartViewProps> = ({
  onBackToMenu,
  onProceedToCheckout,
}) => {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    taxAmount,
    totalAmount,
    totalItemCount,
  } = useCart();

  // Group items by category (Savories vs Beverages)
  const savoryItems = items.filter(i => i.product.category !== 'beverages');
  const beverageItems = items.filter(i => i.product.category === 'beverages');

  if (items.length === 0) {
    return (
      <div className="pb-24">
        <div className="sticky top-12 z-20 bg-[#FCF7EC] border-b border-[#E8D5B7] shadow-2xs">
          <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
            <button
              onClick={onBackToMenu}
              className="w-8 h-8 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] text-[#5B3A12] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h2 className="text-sm sm:text-base font-bold font-serif text-[#91540A]">Your Cart</h2>
            <div className="w-8" />
          </div>
        </div>

        <div className="p-8 text-center my-12">
          <div className="w-16 h-16 rounded-full bg-[#F3DDB9] border border-[#E4C89A] flex items-center justify-center mx-auto text-[#9A5C08] mb-3">
            <UtensilsCrossed className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold font-serif text-[#91540A]">Your Cart is Empty</h3>
          <p className="text-xs text-[#6F583D] mt-1 max-w-xs mx-auto">
            Choose from our authentic Food and artisan Beverages to place an order.
          </p>
          <button
            onClick={onBackToMenu}
            className="mt-5 px-6 py-2.5 rounded-full bg-[#C47709] text-white text-xs font-bold shadow-md hover:bg-[#A66206] transition cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28">
      {/* Sticky Header */}
      <div className="sticky top-12 z-20 bg-[#FCF7EC] border-b border-[#E8D5B7] shadow-2xs">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onBackToMenu}
            className="w-8 h-8 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] text-[#5B3A12] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-sm sm:text-base font-bold font-serif text-[#91540A]">
            Your Cart ({totalItemCount})
          </h2>

          <button
            onClick={clearCart}
            className="text-xs text-[#7A6144] hover:text-rose-600 transition-colors cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start space-y-5 lg:space-y-0">
        <div className="lg:col-span-7 space-y-5">
        {/* Group 1: Savories */}
        {savoryItems.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A97A55] mb-2 px-1">
              Food
            </h3>
            <div className="space-y-3">
              {savoryItems.map(item => (
                <div
                  key={item.cartItemId}
                  className="bg-white rounded-xl border border-[#E8D8C6] p-3 shadow-xs space-y-2.5"
                >
                  <div className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white flex-shrink-0 border border-[#E8D5B7]">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-contain p-0.5"
                        onError={(e: any) => {
                          e.target.src = '/images/items/classic-big-crunch-burger.webp';
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-[#2F2622] truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.cartItemId)}
                          className="text-stone-300 hover:text-rose-600 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {item.selectedOptions && item.selectedOptions.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {item.selectedOptions.map((opt, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] bg-[#F4EEE7] border border-[#E8D8C6] text-[#2F2622] px-1.5 py-0.2 rounded-md"
                            >
                              {opt.optionName} {opt.price > 0 ? `(+₹${opt.price})` : ''}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-bold font-serif text-[#A97A55]">
                          ₹{item.totalPrice.toFixed(2)}
                        </span>

                        {/* Inline Stepper */}
                        <div className="flex items-center bg-[#F4EEE7] border border-[#E8D8C6] rounded-full p-0.5">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="w-6 h-6 rounded-full bg-white hover:bg-stone-100 text-[#2F2622] flex items-center justify-center transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-[#2F2622]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="w-6 h-6 rounded-full bg-[#A97A55] text-white flex items-center justify-center transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {item.specialInstructions && (
                    <div className="p-1.5 bg-[#FAF8F4] rounded-lg text-[10px] text-stone-500 italic">
                      Note: "{item.specialInstructions}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Group 2: Beverages */}
        {beverageItems.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A97A55] mb-2 px-1">
              Beverage
            </h3>
            <div className="space-y-3">
              {beverageItems.map(item => (
                <div
                  key={item.cartItemId}
                  className="bg-white rounded-xl border border-[#E8D8C6] p-3 shadow-xs space-y-2.5"
                >
                  <div className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white flex-shrink-0 border border-[#E8D5B7]">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-contain p-0.5"
                        onError={(e: any) => {
                          e.target.src = '/images/items/spanish-latte.webp';
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-[#2F2622] truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.cartItemId)}
                          className="text-stone-300 hover:text-rose-600 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {item.selectedOptions && item.selectedOptions.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {item.selectedOptions.map((opt, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] bg-[#F4EEE7] border border-[#E8D8C6] text-[#2F2622] px-1.5 py-0.2 rounded-md"
                            >
                              {opt.optionName} {opt.price > 0 ? `(+₹${opt.price})` : ''}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-bold font-serif text-[#A97A55]">
                          ₹{item.totalPrice.toFixed(2)}
                        </span>

                        <div className="flex items-center bg-[#F4EEE7] border border-[#E8D8C6] rounded-full p-0.5">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="w-6 h-6 rounded-full bg-white hover:bg-stone-100 text-[#2F2622] flex items-center justify-center transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-[#2F2622]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="w-6 h-6 rounded-full bg-[#A97A55] text-white flex items-center justify-center transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {item.specialInstructions && (
                    <div className="p-1.5 bg-[#FAF8F4] rounded-lg text-[10px] text-stone-500 italic">
                      Note: "{item.specialInstructions}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        </div>

        {/* Right Column Summary & Checkout (Sticky on Desktop) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          {/* Centered Total Box */}
          <div className="bg-white rounded-xl border border-[#E8D5B7] p-4 sm:p-5 text-center shadow-xs space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm text-[#7A6144]">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm text-[#7A6144]">
              <span>Taxes &amp; GST (5%)</span>
              <span>₹{taxAmount.toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-[#E8D5B7] flex justify-between items-baseline font-bold text-[#3D2A15]">
              <span className="text-sm">Total</span>
              <span className="text-xl font-serif text-[#C47709]">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 px-6 rounded-full bg-[#C47709] hover:bg-[#A66206] text-white font-bold text-sm tracking-wide shadow-md transition flex items-center justify-between cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <span className="flex items-center gap-1 font-serif text-[#FFF4DE]">
                ₹{totalAmount.toFixed(2)}
                <ArrowRight className="w-4 h-4 ml-1" />
              </span>
            </button>

            <button
              type="button"
              onClick={onBackToMenu}
              className="w-full py-2.5 rounded-full border border-[#E8D5B7] bg-white text-xs font-semibold text-[#5B3A12] hover:bg-[#F6EDE0] transition cursor-pointer"
            >
              Add More Items
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
