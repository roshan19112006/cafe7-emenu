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
    tableNumber,
  } = useCart();

  // Group items by category (Savories vs Beverages)
  const savoryItems = items.filter(i => i.product.category !== 'beverages');
  const beverageItems = items.filter(i => i.product.category === 'beverages');

  if (items.length === 0) {
    return (
      <div className="pb-24 animate-in fade-in duration-300">
        <div className="sticky top-12 z-20 bg-white/95 backdrop-blur-xs border-b border-[#E8D8C6] px-4 py-2.5 flex items-center justify-between shadow-2xs">
          <button
            onClick={onBackToMenu}
            className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-sm font-bold font-serif text-[#2F2622]">Your Cart</h2>
          <div className="w-8" />
        </div>

        <div className="p-8 text-center my-12">
          <div className="w-16 h-16 rounded-full bg-[#F4EEE7] flex items-center justify-center mx-auto text-[#A97A55] mb-3">
            <UtensilsCrossed className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold font-serif text-[#2F2622]">Your Cart is Empty</h3>
          <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
            Choose from our authentic Savories and artisan Beverages to place an order.
          </p>
          <button
            onClick={onBackToMenu}
            className="mt-5 px-6 py-2.5 rounded-full bg-[#A97A55] text-white text-xs font-bold shadow-md hover:bg-[#8E643F] transition cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 animate-in fade-in duration-300">
      {/* Sticky Header */}
      <div className="sticky top-12 z-20 bg-white/95 backdrop-blur-xs border-b border-[#E8D8C6] px-4 py-2.5 flex items-center justify-between shadow-2xs">
        <button
          onClick={onBackToMenu}
          className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <h2 className="text-sm font-bold font-serif text-[#2F2622]">
          Your Cart ({totalItemCount})
        </h2>

        <button
          onClick={clearCart}
          className="text-xs text-stone-400 hover:text-rose-600 transition"
        >
          Clear
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* Table info */}
        {tableNumber && (
          <div className="p-2.5 rounded-xl bg-[#F4EEE7] border border-[#E8D8C6] flex items-center justify-between text-xs font-semibold text-[#2F2622]">
            <span>Ordering for:</span>
            <span className="font-bold text-[#A97A55]">{tableNumber}</span>
          </div>
        )}

        {/* Group 1: Savories */}
        {savoryItems.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A97A55] mb-2 px-1">
              Savories
            </h3>
            <div className="space-y-3">
              {savoryItems.map(item => (
                <div
                  key={item.cartItemId}
                  className="bg-white rounded-xl border border-[#E8D8C6] p-3 shadow-xs space-y-2.5"
                >
                  <div className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#F4EEE7] flex-shrink-0 border border-stone-200">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        onError={(e: any) => {
                          e.target.src = '/images/hero_burger.webp';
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
              Beverages
            </h3>
            <div className="space-y-3">
              {beverageItems.map(item => (
                <div
                  key={item.cartItemId}
                  className="bg-white rounded-xl border border-[#E8D8C6] p-3 shadow-xs space-y-2.5"
                >
                  <div className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#F4EEE7] flex-shrink-0 border border-stone-200">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        onError={(e: any) => {
                          e.target.src = '/images/items/latte.webp';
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

        {/* Aspro Centered Total Box */}
        <div className="bg-white rounded-xl border border-[#E8D8C6] p-4 text-center shadow-xs space-y-1">
          <div className="flex justify-between text-xs text-stone-500">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs text-stone-500">
            <span>Taxes & GST (5%)</span>
            <span>₹{taxAmount.toFixed(2)}</span>
          </div>
          <div className="pt-2 border-t border-[#E8D8C6] flex justify-between items-baseline font-bold text-[#2F2622]">
            <span className="text-sm">Total</span>
            <span className="text-xl font-serif text-[#A97A55]">₹{totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={onProceedToCheckout}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#2F2622] to-[#443833] hover:from-[#A97A55] hover:to-[#8E643F] text-white font-bold text-sm tracking-wide shadow-md transition flex items-center justify-between cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <span className="flex items-center gap-1 font-serif text-[#D2B08A]">
              ₹{totalAmount.toFixed(2)}
              <ArrowRight className="w-4 h-4 ml-1" />
            </span>
          </button>

          <button
            type="button"
            onClick={onBackToMenu}
            className="w-full py-2.5 rounded-full border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-100 transition cursor-pointer"
          >
            Add More Items
          </button>
        </div>
      </div>
    </div>
  );
};
