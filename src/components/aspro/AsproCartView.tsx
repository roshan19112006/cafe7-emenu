'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface AsproCartViewProps {
  onBackToMenu: () => void;
  onProceedToCheckout?: () => void;
}

export const AsproCartView: React.FC<AsproCartViewProps> = ({
  onBackToMenu,
}) => {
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
  } = useCart();

  // Group items by category (Food, Beverages, Desserts)
  const savoryItems = items.filter(
    i => i.product.category !== 'beverages' && i.product.category !== 'desserts'
  );
  const beverageItems = items.filter(i => i.product.category === 'beverages');
  const dessertItems = items.filter(i => i.product.category === 'desserts');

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
            Choose from our authentic Food, Beverages, and Desserts to place an order.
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
                        <div>
                          <span className="text-xs sm:text-sm font-bold font-sans text-[#C47709]">
                            ₹{(item.totalPrice + (isTakeaway ? takeawayFeePerItem * item.quantity : 0)).toFixed(2)}
                          </span>
                          {isTakeaway && (
                            <span className="ml-1.5 text-[10px] font-semibold text-[#91540A] bg-[#F3DDB9] px-1.5 py-0.5 rounded-full">
                              +₹{takeawayFeePerItem * item.quantity} Takeaway
                            </span>
                          )}
                        </div>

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
                        <div>
                          <span className="text-xs sm:text-sm font-bold font-sans text-[#C47709]">
                            ₹{(item.totalPrice + (isTakeaway ? takeawayFeePerItem * item.quantity : 0)).toFixed(2)}
                          </span>
                          {isTakeaway && (
                            <span className="ml-1.5 text-[10px] font-semibold text-[#91540A] bg-[#F3DDB9] px-1.5 py-0.5 rounded-full">
                              +₹{takeawayFeePerItem * item.quantity} Takeaway
                            </span>
                          )}
                        </div>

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

        {/* Group 3: Desserts */}
        {dessertItems.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A97A55] mb-2 px-1">
              Desserts
            </h3>
            <div className="space-y-3">
              {dessertItems.map(item => (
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
                          e.target.src = '/images/items/dessert-affogato.webp';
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
                        <div>
                          <span className="text-xs sm:text-sm font-bold font-sans text-[#C47709]">
                            ₹{(item.totalPrice + (isTakeaway ? takeawayFeePerItem * item.quantity : 0)).toFixed(2)}
                          </span>
                          {isTakeaway && (
                            <span className="ml-1.5 text-[10px] font-semibold text-[#91540A] bg-[#F3DDB9] px-1.5 py-0.5 rounded-full">
                              +₹{takeawayFeePerItem * item.quantity} Takeaway
                            </span>
                          )}
                        </div>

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

        {/* Right Column Summary & Takeaway Calculator (Sticky on Desktop) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          {/* Takeaway Price Calculator Toggle Button */}
          <div className="bg-white rounded-xl border border-[#E8D5B7] p-4 shadow-xs space-y-2.5">
            <span className="block text-xs font-bold uppercase tracking-wide text-[#91540A]">
              Order Type
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsTakeaway(false)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  !isTakeaway
                    ? 'bg-[#C47709] text-white border-[#C47709] shadow-xs'
                    : 'bg-[#FAF4E8] text-[#5B3A12] border-[#E8D5B7] hover:bg-[#F3E7D2]'
                }`}
              >
                Dine-In
              </button>
              <button
                type="button"
                onClick={() => setIsTakeaway(true)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center justify-center gap-1 ${
                  isTakeaway
                    ? 'bg-[#C47709] text-white border-[#C47709] shadow-xs'
                    : 'bg-[#FAF4E8] text-[#5B3A12] border-[#E8D5B7] hover:bg-[#F3E7D2]'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Takeaway (+₹10/item)</span>
              </button>
            </div>
            <p className="text-[11px] text-[#7A6144]">
              {isTakeaway
                ? `Takeaway selected: ₹10 added for each product (${totalItemCount} ${totalItemCount === 1 ? 'item' : 'items'} = +₹${takeawayCharge}).`
                : 'Tap Takeaway to add ₹10 per product and calculate takeaway total.'}
            </p>
          </div>

          {/* Centered Total Box */}
          <div className="bg-white rounded-xl border border-[#E8D5B7] p-4 sm:p-5 text-center shadow-xs space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm text-[#7A6144]">
              <span>Items Subtotal</span>
              <span>₹{baseSubtotal.toFixed(2)}</span>
            </div>
            {isTakeaway && (
              <div className="flex justify-between text-xs sm:text-sm font-semibold text-[#C47709]">
                <span>Takeaway Charge (₹10 × {totalItemCount})</span>
                <span>+₹{takeawayCharge.toFixed(2)}</span>
              </div>
            )}
            {!isTakeaway ? (
              <div className="flex justify-between text-xs sm:text-sm text-[#7A6144]">
                <span>Taxes &amp; GST (5%)</span>
                <span>₹{taxAmount.toFixed(2)}</span>
              </div>
            ) : (
              <div className="flex justify-between text-xs sm:text-sm text-[#7A6144]">
                <span>GST (No GST for Takeaway)</span>
                <span>₹0.00</span>
              </div>
            )}
            <div className="pt-2 border-t border-[#E8D5B7] flex justify-between items-baseline font-bold text-[#3D2A15]">
              <span className="text-sm">Total</span>
              <span className="text-xl font-sans text-[#C47709]">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Bill Counter Instructions (No Automatic Message Sender) */}
          <div className="space-y-2.5 pt-1">
            <div className="rounded-2xl border-2 border-[#C47709]/60 bg-[#F6EDE0] p-4 text-center space-y-1.5 shadow-xs">
              <p className="text-xs sm:text-sm font-bold font-serif text-[#91540A] uppercase tracking-wide">
                Order at the Bill Counter
              </p>
              <p className="text-xs text-[#3D2A15] leading-relaxed font-medium">
                Please say the products you kept in your cart at the bill counter. There is no automatic message or order sender.
              </p>
            </div>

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
