'use client';

import React, { useState } from 'react';
import { ArrowLeft, User, Phone, MapPin, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Order } from '@/types/cafe7';

interface AsproCheckoutViewProps {
  onBackToCart: () => void;
  onOrderPlaced: (order: Order) => void;
}

export const AsproCheckoutView: React.FC<AsproCheckoutViewProps> = ({
  onBackToCart,
  onOrderPlaced,
}) => {
  const { items, subtotal, taxAmount, totalAmount, tableNumber, setTableNumber, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [customTable, setCustomTable] = useState(tableNumber || 'Table 1');
  const [comments, setComments] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim()) {
      setError('Please enter your full name');
      return;
    }

    if (!customerPhone.trim() || customerPhone.trim().length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        orderType,
        tableNumber: orderType === 'dine-in' ? customTable.trim() : undefined,
        specialInstructions: comments.trim() || undefined,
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

      if (orderType === 'dine-in' && customTable) {
        setTableNumber(customTable);
      }

      clearCart();
      onOrderPlaced(data.order);
    } catch (err: any) {
      setError(err.message || 'Error placing order');
      setLoading(false);
    }
  };

  return (
    <div className="pb-28">
      {/* Sticky Header */}
      <div className="sticky top-12 z-20 bg-white border-b border-[#E8D8C6] shadow-2xs">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onBackToCart}
            className="w-8 h-8 rounded-full bg-[#F4EEE7] hover:bg-stone-200 text-[#2F2622] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-sm sm:text-base font-bold font-serif text-[#2F2622]">Checkout</h2>

          <div className="w-8" />
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="max-w-5xl mx-auto p-4 sm:p-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start space-y-4 lg:space-y-0">
        <div className="lg:col-span-7 space-y-4">
        {/* Dining Type */}
        <div className="bg-white rounded-xl border border-[#E8D8C6] p-3.5 shadow-2xs space-y-3">
          <label className="block text-xs font-bold text-[#2F2622] uppercase tracking-wide">
            Dining Option
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setOrderType('dine-in')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition ${
                orderType === 'dine-in'
                  ? 'bg-[#2F2622] text-white shadow-xs'
                  : 'bg-[#F4EEE7] text-stone-700 hover:bg-stone-200'
              }`}
            >
              Dine-In
            </button>
            <button
              type="button"
              onClick={() => setOrderType('takeaway')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition ${
                orderType === 'takeaway'
                  ? 'bg-[#2F2622] text-white shadow-xs'
                  : 'bg-[#F4EEE7] text-stone-700 hover:bg-stone-200'
              }`}
            >
              Takeaway
            </button>
          </div>

          {orderType === 'dine-in' && (
            <div className="pt-2">
              <label className="block text-[11px] font-bold text-[#2F2622] mb-1">
                Table Number
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#A97A55]" />
                <input
                  type="text"
                  value={customTable}
                  onChange={e => setCustomTable(e.target.value)}
                  placeholder="e.g. Table 4"
                  required
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E8D8C6] font-semibold text-[#2F2622]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Contact Details */}
        <div className="bg-white rounded-xl border border-[#E8D8C6] p-3.5 shadow-2xs space-y-3">
          <label className="block text-xs font-bold text-[#2F2622] uppercase tracking-wide">
            Customer Contact
          </label>

          <div>
            <label className="block text-[11px] font-bold text-[#2F2622] mb-1">
              Your Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#A97A55]" />
              <input
                type="text"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                placeholder="Full name"
                required
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E8D8C6] text-[#2F2622]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#2F2622] mb-1">
              Mobile Number *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#A97A55]" />
              <input
                type="tel"
                value={customerPhone}
                onChange={e => setCustomerPhone(e.target.value)}
                placeholder="10-digit phone number"
                required
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E8D8C6] text-[#2F2622]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#2F2622] mb-1">
              Kitchen Instructions (optional)
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-2.5 w-3.5 h-3.5 text-[#A97A55]" />
              <textarea
                value={comments}
                onChange={e => setComments(e.target.value)}
                placeholder="e.g. extra napkins, serve coffee first..."
                rows={2}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E8D8C6] text-[#2F2622] resize-none"
              />
            </div>
          </div>
        </div>

        </div>

        {/* Right Summary Column (Sticky on Desktop) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          {/* Order Summary Pill */}
          <div className="bg-[#F4EEE7] rounded-xl border border-[#E8D8C6] p-4 text-xs sm:text-sm space-y-1.5 text-[#3B312C]/80">
            <div className="flex justify-between">
              <span>Subtotal ({items.length} items)</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes & GST (5%)</span>
              <span>₹{taxAmount.toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-[#E8D8C6] flex justify-between font-bold text-[#2F2622]">
              <span>Total Payable</span>
              <span className="font-serif text-base text-[#A97A55]">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Place Order CTA */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#2F2622] to-[#443833] hover:from-[#A97A55] hover:to-[#8E643F] text-white font-bold text-sm tracking-wide shadow-md transition disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Transmitting Order...</span>
              </div>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#D2B08A]" />
                <span>PLACE ORDER • ₹{totalAmount.toFixed(2)}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
