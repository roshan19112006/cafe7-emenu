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
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-white border border-[#E8D8C6] flex-shrink-0 p-1">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  className="object-contain p-1"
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
                  <div>
                    <span className="text-base font-bold text-[#A97A55] font-sans">
                      ₹{(item.totalPrice + (isTakeaway ? takeawayFeePerItem * item.quantity : 0)).toFixed(2)}
                    </span>
                    {isTakeaway && (
                      <span className="ml-2 inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#B45309]/10 text-[#B45309]">
                        +₹{takeawayFeePerItem * item.quantity} Takeaway
                      </span>
                    )}
                  </div>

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

        {/* Order Mode Calculator (Dine-In vs Takeaway +₹10/item) */}
        <div className="bg-white rounded-3xl border border-[#E8D8C6] p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2F2622]">
              Order Type
            </span>
            <span className="text-[11px] font-medium text-[#7C522E]">
              Takeaway adds ₹{takeawayFeePerItem} per item
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setIsTakeaway(false)}
              className={`py-2.5 px-3 rounded-2xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                !isTakeaway
                  ? 'bg-[#2F2622] text-white border-[#2F2622] shadow-xs'
                  : 'bg-[#FDFBF7] text-[#3B312C] border-[#E8D8C6] hover:bg-[#F5EBD9]'
              }`}
            >
              Dine-In
            </button>
            <button
              type="button"
              onClick={() => setIsTakeaway(true)}
              className={`py-2.5 px-3 rounded-2xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                isTakeaway
                  ? 'bg-[#B45309] text-white border-[#B45309] shadow-xs'
                  : 'bg-[#FDFBF7] text-[#3B312C] border-[#E8D8C6] hover:bg-[#F5EBD9]'
              }`}
            >
              Takeaway (+₹{takeawayFeePerItem}/item)
            </button>
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="bg-white rounded-3xl border border-[#E8D8C6] p-5 sm:p-6 shadow-xs space-y-3">
          <div className="space-y-2 text-xs sm:text-sm text-[#3B312C]/80">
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
                <span>GST & Taxes (5%)</span>
                <span className="font-semibold text-[#2F2622]">₹{taxAmount.toFixed(2)}</span>
              </div>
            ) : (
              <div className="flex justify-between text-[#7C522E]">
                <span>GST (No GST for Takeaway)</span>
                <span className="font-semibold text-[#2F2622]">₹0.00</span>
              </div>
            )}
            <div className="pt-3 border-t border-[#E8D8C6] flex justify-between items-baseline text-base font-bold text-[#2F2622]">
              <span>Final Total</span>
              <span className="font-sans text-xl text-[#A97A55]">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-3 space-y-3">
            <div className="rounded-2xl bg-[#FFFDF8] border border-[#C88424]/40 p-4 text-center space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                Order at the Bill Counter
              </p>
              <p className="text-xs sm:text-sm text-[#3B312C] leading-relaxed">
                Please say the products you kept in your cart at the bill counter. There is no automatic message or order sender.
              </p>
            </div>
            <Link
              href="/"
              className="w-full py-3 px-6 rounded-full border border-[#E8D8C6] bg-[#FDFBF7] hover:bg-[#F5EBD9] text-[#2F2622] font-bold text-sm tracking-wide transition flex items-center justify-center gap-2"
            >
              <span>Back to Menu</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
