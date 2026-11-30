'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, CheckCircle2, ShieldCheck, UtensilsCrossed, Phone, User, MapPin, MessageSquare, AlertCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Header } from '@/components/Header';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    clearCart,
    subtotal,
    taxAmount,
    totalAmount,
    totalItemCount,
    tableNumber,
    setTableNumber,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [customTable, setCustomTable] = useState(tableNumber || 'Table 1');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!customerName.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }

    if (!customerPhone.trim() || customerPhone.trim().length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number');
      return;
    }

    if (items.length === 0) {
      setErrorMessage('Your cart is empty. Please add items before placing order.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        orderType,
        tableNumber: orderType === 'dine-in' ? customTable.trim() : undefined,
        specialInstructions: specialInstructions.trim() || undefined,
        items: items.map(it => ({
          productId: it.product.id,
          name: it.product.name,
          category: it.product.category,
          price: it.product.price,
          quantity: it.quantity,
          selectedOptions: it.selectedOptions,
          specialInstructions: it.specialInstructions,
          itemTotal: it.totalPrice,
        })),
        subtotal,
        taxAmount,
        totalAmount,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to place order');
      }

      // Update stored table number if changed
      if (orderType === 'dine-in' && customTable) {
        setTableNumber(customTable);
      }

      // Clear the cart
      clearCart();

      // Redirect to confirmation page
      router.push(`/order/${data.order.id}`);
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error while placing order');
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col">
        {/* Simple Top Navigation */}
        <div className="bg-[#2F2622] text-[#E8D8C6] py-3 px-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold hover:text-white transition">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Menu</span>
            </Link>
            <span className="font-serif font-bold text-sm tracking-wide">CAFE 7</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-[#F4EEE7] border border-[#E8D8C6] flex items-center justify-center text-[#A97A55] mb-4">
            <UtensilsCrossed className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-serif text-[#2F2622]">Your Cart is Empty</h2>
          <p className="text-sm text-[#3B312C]/70 mt-2 max-w-sm">
            You don't have any burgers or beverages in your cart yet.
          </p>
          <Link
            href="/"
            className="mt-6 px-6 py-3 rounded-full bg-[#A97A55] hover:bg-[#8E643F] text-white text-sm font-bold shadow-md transition"
          >
            Explore Cafe 7 Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3B312C]">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30 bg-[#2F2622] text-white py-3.5 px-4 sm:px-6 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#D2B08A] hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Menu</span>
          </Link>
          <div className="text-center">
            <h1 className="text-base sm:text-lg font-bold font-serif tracking-wide text-white">CHECKOUT</h1>
            <p className="text-[10px] text-stone-300">Cafe 7 Digital Ordering</p>
          </div>
          <span className="text-xs bg-white/10 px-2.5 py-1 rounded-full text-stone-300 font-medium">
            {totalItemCount} Items
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Customer & Dining Details Form (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handleSubmitOrder} id="checkout-form" className="space-y-6">
              {/* Dining Mode Toggle: Dine-In vs Takeaway */}
              <div className="bg-white p-5 rounded-2xl border border-[#E8D8C6] shadow-xs">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#A97A55] mb-3">
                  1. Order Preference
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setOrderType('dine-in')}
                    className={`p-3.5 rounded-xl border-2 text-center transition cursor-pointer ${
                      orderType === 'dine-in'
                        ? 'border-[#A97A55] bg-[#F4EEE7] text-[#2F2622] font-bold shadow-2xs'
                        : 'border-[#E8D8C6] bg-white text-[#3B312C]/80 hover:border-[#A97A55]/50'
                    }`}
                  >
                    <div className="text-sm font-bold">Dine-in</div>
                    <div className="text-[11px] text-[#3B312C]/70 mt-0.5">Eat at cafe table</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('takeaway')}
                    className={`p-3.5 rounded-xl border-2 text-center transition cursor-pointer ${
                      orderType === 'takeaway'
                        ? 'border-[#A97A55] bg-[#F4EEE7] text-[#2F2622] font-bold shadow-2xs'
                        : 'border-[#E8D8C6] bg-white text-[#3B312C]/80 hover:border-[#A97A55]/50'
                    }`}
                  >
                    <div className="text-sm font-bold">Takeaway</div>
                    <div className="text-[11px] text-[#3B312C]/70 mt-0.5">Self-pickup parcel</div>
                  </button>
                </div>

                {orderType === 'dine-in' && (
                  <div className="mt-4 pt-4 border-t border-[#E8D8C6]/80">
                    <label className="block text-xs font-bold text-[#2F2622] mb-1.5">
                      Table Number <span className="text-[#A97A55]">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A97A55]" />
                      <input
                        type="text"
                        value={customTable}
                        onChange={e => setCustomTable(e.target.value)}
                        placeholder="e.g. Table 4, Booth 2"
                        required
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622] font-medium"
                      />
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">
                      Identified from your table QR code or dining location.
                    </p>
                  </div>
                )}
              </div>

              {/* Customer Contact Details */}
              <div className="bg-white p-5 rounded-2xl border border-[#E8D8C6] shadow-xs space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#A97A55]">
                  2. Contact Information
                </h3>

                <div>
                  <label className="block text-xs font-bold text-[#2F2622] mb-1.5">
                    Your Full Name <span className="text-[#A97A55]">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A97A55]" />
                    <input
                      type="text"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      placeholder="e.g. Arun Kumar"
                      required
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2F2622] mb-1.5">
                    Mobile Number <span className="text-[#A97A55]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A97A55]" />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 9840123456"
                      required
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
                    />
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1">
                    Order confirmation & receipt will be associated with this number.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2F2622] mb-1.5">
                    Special Cooking / Dining Instructions
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-[#A97A55]" />
                    <textarea
                      value={specialInstructions}
                      onChange={e => setSpecialInstructions(e.target.value)}
                      placeholder="e.g. Please bring extra tissue papers, make latte extra hot..."
                      rows={2}
                      maxLength={180}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] resize-none text-[#2F2622]"
                    />
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary Box (Right Column) */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 bg-white p-5 sm:p-6 rounded-2xl border border-[#E8D8C6] shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#A97A55] border-b border-[#E8D8C6] pb-3 flex items-center justify-between">
                <span>Order Summary</span>
                <span className="text-xs text-stone-500 font-normal">Shared Cart</span>
              </h3>

              {/* Items List */}
              <div className="max-h-64 overflow-y-auto divide-y divide-[#E8D8C6]/60 pr-1">
                {items.map(item => (
                  <div key={item.cartItemId} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-[#2F2622]">
                        {item.quantity}x {item.product.name}
                      </div>
                      {item.selectedOptions && item.selectedOptions.length > 0 && (
                        <div className="text-[11px] text-stone-500">
                          {item.selectedOptions.map(o => o.optionName).join(', ')}
                        </div>
                      )}
                      {item.specialInstructions && (
                        <div className="text-[10px] text-[#A97A55] italic">
                          "{item.specialInstructions}"
                        </div>
                      )}
                    </div>
                    <div className="font-serif font-bold text-[#2F2622] whitespace-nowrap">
                      ₹{item.totalPrice.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-[#E8D8C6] space-y-2 text-xs text-[#3B312C]/80">
                <div className="flex justify-between">
                  <span>Subtotal ({totalItemCount} items)</span>
                  <span className="font-semibold text-[#2F2622]">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST & Service Charge (5%)</span>
                  <span className="font-semibold text-[#2F2622]">₹{taxAmount.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-[#E8D8C6] flex justify-between items-baseline text-base font-bold text-[#2F2622]">
                  <span>Total Amount</span>
                  <span className="font-serif text-xl text-[#A97A55]">₹{totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                form="checkout-form"
                disabled={isSubmitting}
                className="w-full mt-4 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#2F2622] via-[#3B312C] to-[#2F2622] hover:from-[#A97A55] hover:to-[#8E643F] text-white font-bold text-sm tracking-wide shadow-lg transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Placing Your Order...</span>
                  </div>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#D2B08A] group-hover:scale-110 transition-transform" />
                    <span>PLACE ORDER • ₹{totalAmount.toFixed(2)}</span>
                  </>
                )}
              </button>

              <div className="pt-2 text-center text-[11px] text-stone-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#009767]" />
                <span>Verified Direct Table & Kitchen Order</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
