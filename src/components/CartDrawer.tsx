'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, UtensilsCrossed, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
    baseSubtotal,
    isTakeaway,
    setIsTakeaway,
    takeawayFeePerItem,
    takeawayCharge,
    subtotal,
    taxAmount,
    totalAmount,
    totalItemCount,
    tableNumber,
  } = useCart();

  if (!isCartDrawerOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Dark Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartDrawerOpen(false)}
          className="fixed inset-0 bg-[#14100E]/75 backdrop-blur-sm transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-screen max-w-md bg-[#FAF8F4] border-l border-[#E8D8C6] shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 sm:p-6 bg-white border-b border-[#E8D8C6] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F4EEE7] border border-[#E8D8C6] flex items-center justify-center text-[#A97A55]">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif text-[#2F2622]">Your Order</h3>
                  <p className="text-xs text-[#3B312C]/70">
                    {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'} in shared cart
                    {tableNumber ? ` • ${tableNumber}` : ''}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 divide-y divide-[#E8D8C6]/70">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-[#F4EEE7] flex items-center justify-center text-[#A97A55] mb-4">
                    <UtensilsCrossed className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-bold font-serif text-[#2F2622]">Your Cart is Empty</h4>
                  <p className="text-xs text-[#3B312C]/70 mt-1 max-w-xs">
                    Explore our crunchy Burgers and artisan Beverages to start your order.
                  </p>
                  <button
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="mt-5 px-5 py-2.5 rounded-full bg-[#A97A55] text-white text-xs font-semibold hover:bg-[#8E643F] transition cursor-pointer shadow-xs"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.cartItemId} className="py-4 first:pt-0 last:pb-0 flex gap-3.5">
                    {/* Thumbnail */}
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#F4EEE7] border border-[#E8D8C6] flex-shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        onError={(e: any) => {
                          e.target.src = item.product.category === 'burgers' ? '/images/hero_burger.webp' : '/images/items/latte.webp';
                        }}
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="text-xs sm:text-sm font-semibold text-[#2F2622] truncate">
                          {item.product.name}
                        </h5>
                        <button
                          onClick={() => removeItem(item.cartItemId)}
                          className="text-stone-400 hover:text-rose-600 transition p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Customizations summary */}
                      {item.selectedOptions && item.selectedOptions.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {item.selectedOptions.map((opt, idx) => (
                            <span
                              key={idx}
                              className="inline-block text-[10px] bg-[#F4EEE7] border border-[#E8D8C6] text-[#3B312C] px-1.5 py-0.5 rounded-md"
                            >
                              {opt.optionName} {opt.price > 0 ? `(+₹${opt.price})` : ''}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Special instructions */}
                      {item.specialInstructions && (
                        <p className="mt-1 text-[10px] text-stone-500 italic truncate">
                          Note: "{item.specialInstructions}"
                        </p>
                      )}

                      {/* Price & Quantity Controls */}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div>
                          <span className="text-xs sm:text-sm font-bold text-[#A97A55] font-sans">
                            ₹{(item.totalPrice + (isTakeaway ? takeawayFeePerItem * item.quantity : 0)).toFixed(2)}
                          </span>
                          {isTakeaway && (
                            <span className="ml-1.5 inline-block text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#B45309]/10 text-[#B45309]">
                              +₹{takeawayFeePerItem * item.quantity} Takeaway
                            </span>
                          )}
                        </div>

                        <div className="flex items-center bg-white border border-[#E8D8C6] rounded-full p-0.5 shadow-2xs">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="w-6 h-6 rounded-full hover:bg-stone-100 text-[#2F2622] flex items-center justify-center transition cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-[#2F2622] min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="w-6 h-6 rounded-full bg-[#A97A55] text-white hover:bg-[#8E643F] flex items-center justify-center transition cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Bill Counter Notice */}
            {items.length > 0 && (
              <div className="p-5 sm:p-6 bg-white border-t border-[#E8D8C6] space-y-3 shadow-lg">
                {/* Order Mode Toggle */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsTakeaway(false)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      !isTakeaway
                        ? 'bg-[#2F2622] text-white border-[#2F2622]'
                        : 'bg-[#FDFBF7] text-[#3B312C] border-[#E8D8C6] hover:bg-[#F5EBD9]'
                    }`}
                  >
                    Dine-In
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsTakeaway(true)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      isTakeaway
                        ? 'bg-[#B45309] text-white border-[#B45309]'
                        : 'bg-[#FDFBF7] text-[#3B312C] border-[#E8D8C6] hover:bg-[#F5EBD9]'
                    }`}
                  >
                    Takeaway (+₹{takeawayFeePerItem}/item)
                  </button>
                </div>

                <div className="space-y-1.5 text-xs text-[#3B312C]/80">
                  <div className="flex justify-between">
                    <span>Items Subtotal</span>
                    <span className="font-semibold text-[#2F2622]">₹{baseSubtotal.toFixed(2)}</span>
                  </div>
                  {isTakeaway && (
                    <div className="flex justify-between text-[#B45309] font-medium">
                      <span>Takeaway Charge (₹{takeawayFeePerItem} × {totalItemCount})</span>
                      <span className="font-semibold">+₹{takeawayCharge.toFixed(2)}</span>
                    </div>
                  )}
                  {!isTakeaway ? (
                    <div className="flex justify-between">
                      <span>Taxes & GST (5%)</span>
                      <span className="font-semibold text-[#2F2622]">₹{taxAmount.toFixed(2)}</span>
                    </div>
                  ) : (
                    <div className="flex justify-between text-[#7C522E]">
                      <span>GST (No GST for Takeaway)</span>
                      <span className="font-semibold text-[#2F2622]">₹0.00</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-[#E8D8C6] flex justify-between text-sm sm:text-base font-bold text-[#2F2622]">
                    <span>Total Amount</span>
                    <span className="font-sans text-[#A97A55] text-lg">₹{totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#FFFDF8] border border-[#C88424]/40 p-3 text-center space-y-0.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                    Order at the Bill Counter
                  </p>
                  <p className="text-[11px] text-[#3B312C] leading-snug">
                    Please say the products you kept in your cart at the bill counter. There is no automatic message or order sender.
                  </p>
                </div>

                <div className="pt-1 flex gap-2">
                  <button
                    onClick={clearCart}
                    className="py-2.5 px-4 rounded-full border border-stone-300 hover:border-stone-400 text-stone-500 hover:text-stone-700 text-xs font-semibold transition cursor-pointer"
                    title="Clear cart"
                  >
                    Clear
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="flex-1 py-2.5 px-5 rounded-full bg-[#2F2622] hover:bg-[#A97A55] text-white font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-xs"
                  >
                    Add More Items
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
