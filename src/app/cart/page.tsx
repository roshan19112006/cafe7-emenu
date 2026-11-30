'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Trash2, Plus, Minus, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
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

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-between">
        <div className="bg-[#2F2622] text-white py-3 px-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#D2B08A] hover:text-white">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Menu</span>
            </Link>
            <span className="font-serif font-bold text-sm">CAFE 7 CART</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-[#F4EEE7] border border-[#E8D8C6] flex items-center justify-center text-[#A97A55] mb-4">
            <UtensilsCrossed className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-serif text-[#2F2622]">Your Cart is Empty</h2>
          <p className="text-xs text-[#3B312C]/70 mt-1 max-w-sm">
            Add your favourite burgers, fries, coffees or milkshakes from the menu.
          </p>
          <Link
            href="/"
            className="mt-6 px-6 py-2.5 rounded-full bg-[#A97A55] hover:bg-[#8E643F] text-white text-xs font-bold shadow-md transition"
          >
            Explore Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3B312C] pb-12">
      {/* Top Navbar */}
      <div className="bg-[#2F2622] text-white py-3.5 px-4 shadow-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D2B08A] hover:text-white">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Menu</span>
          </Link>
          <div className="text-center">
            <h1 className="text-base font-bold font-serif">SHOPPING CART</h1>
            <p className="text-[10px] text-stone-300">
              {totalItemCount} Items {tableNumber ? `• ${tableNumber}` : ''}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-stone-300 hover:text-rose-400 transition"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Items List */}
        <div className="bg-white rounded-3xl border border-[#E8D8C6] p-5 sm:p-6 shadow-xs divide-y divide-[#E8D8C6]/70">
          {items.map(item => (
            <div key={item.cartItemId} className="py-4 first:pt-0 last:pb-0 flex gap-4">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#F4EEE7] border border-[#E8D8C6] flex-shrink-0">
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

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm sm:text-base font-bold text-[#2F2622] truncate">
                    {item.product.name}
                  </h4>
                  <button
                    onClick={() => removeItem(item.cartItemId)}
                    className="text-stone-400 hover:text-rose-600 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {item.selectedOptions && item.selectedOptions.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {item.selectedOptions.map((opt, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-[#F4EEE7] border border-[#E8D8C6] text-[#3B312C] px-2 py-0.5 rounded-md"
                      >
                        {opt.optionName} {opt.price > 0 ? `(+₹${opt.price})` : ''}
                      </span>
                    ))}
                  </div>
                )}

                {item.specialInstructions && (
                  <p className="mt-1 text-[11px] text-stone-500 italic">
                    "{item.specialInstructions}"
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-base font-bold text-[#A97A55] font-serif">
                    ₹{item.totalPrice.toFixed(2)}
                  </span>

                  <div className="flex items-center bg-[#F4EEE7] border border-[#E8D8C6] rounded-full p-0.5">
                    <button
                      onClick={() => updateQuantity(item.cartItemId, -1)}
                      className="w-7 h-7 rounded-full bg-white hover:bg-stone-100 text-[#2F2622] flex items-center justify-center transition cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-[#2F2622] min-w-[24px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.cartItemId, 1)}
                      className="w-7 h-7 rounded-full bg-[#A97A55] text-white hover:bg-[#8E643F] flex items-center justify-center transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Summary */}
        <div className="bg-white rounded-3xl border border-[#E8D8C6] p-5 sm:p-6 shadow-xs space-y-3">
          <div className="space-y-2 text-xs sm:text-sm text-[#3B312C]/80">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-[#2F2622]">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>GST & Taxes (5%)</span>
              <span className="font-semibold text-[#2F2622]">₹{taxAmount.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-[#E8D8C6] flex justify-between items-baseline text-base font-bold text-[#2F2622]">
              <span>Final Total</span>
              <span className="font-serif text-xl text-[#A97A55]">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-3">
            <Link
              href="/checkout"
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#2F2622] to-[#443833] hover:from-[#A97A55] hover:to-[#8E643F] text-white font-bold text-sm tracking-wide shadow-md transition flex items-center justify-between group cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <span className="flex items-center gap-1 font-serif text-[#D2B08A]">
                ₹{totalAmount.toFixed(2)}
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
