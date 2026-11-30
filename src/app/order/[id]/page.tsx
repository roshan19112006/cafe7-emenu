'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Clock,
  ChefHat,
  Bell,
  ArrowLeft,
  UtensilsCrossed,
  Printer,
  Sparkles,
  PhoneCall,
  MapPin,
  RefreshCw,
} from 'lucide-react';
import { Order, OrderStatus } from '@/types/cafe7';

export default function OrderConfirmationPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchOrder = async (isManual = false) => {
    if (isManual) setIsRefreshing(true);
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      const data = await res.json();
      if (res.ok && data.success && data.order) {
        setOrder(data.order);
        setLastRefreshed(new Date());
      } else {
        setError(data.error || 'Order not found');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load order');
    } finally {
      setLoading(false);
      if (isManual) setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrder();

    // Trigger confetti on initial load
    try {
      confetti({
        particleCount: 65,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#A97A55', '#D2B08A', '#2F2622', '#009767'],
      });
    } catch {}

    // Poll for status updates every 10 seconds
    const interval = setInterval(() => {
      fetchOrder();
    }, 10000);

    return () => clearInterval(interval);
  }, [orderId]);

  const getStatusStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 0;
      case 'accepted':
        return 1;
      case 'preparing':
        return 2;
      case 'ready':
        return 3;
      case 'completed':
        return 4;
      default:
        return 0;
    }
  };

  const statusSteps = [
    { title: 'Order Received', desc: 'Sent to Cafe 7 Kitchen' },
    { title: 'Accepted', desc: 'Order confirmed by staff' },
    { title: 'Preparing', desc: 'Freshly sizzling on grill' },
    { title: 'Ready', desc: 'Ready for table or pickup' },
    { title: 'Completed', desc: 'Delivered & Served' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-[#A97A55]/30 border-t-[#A97A55] animate-spin mb-4" />
        <h3 className="text-lg font-bold font-serif text-[#2F2622]">Loading Order Status...</h3>
        <p className="text-xs text-stone-500 mt-1">Connecting to Cafe 7 kitchen</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <UtensilsCrossed className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold font-serif text-[#2F2622]">Order Not Found</h2>
        <p className="text-xs text-stone-600 mt-2 max-w-sm">
          {error || 'The requested order ID could not be retrieved.'}
        </p>
        <Link
          href="/"
          className="mt-6 px-6 py-2.5 rounded-full bg-[#A97A55] text-white text-xs font-bold shadow-md hover:bg-[#8E643F] transition"
        >
          Return to Menu
        </Link>
      </div>
    );
  }

  const currentStep = getStatusStepIndex(order.status);
  const isCancelled = order.status === 'cancelled';

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3B312C] pb-12">
      {/* Top Banner */}
      <div className="bg-[#2F2622] text-white py-3 px-4 shadow-md">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D2B08A] hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Order More Items</span>
          </Link>
          <span className="font-serif font-bold text-sm text-white">CAFE 7 ORDER STATUS</span>
          <button
            onClick={() => fetchOrder(true)}
            disabled={isRefreshing}
            className="text-xs text-stone-300 hover:text-white flex items-center gap-1 transition"
            title="Refresh order status"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Success Header Card */}
        <div className="bg-white rounded-3xl border border-[#E8D8C6] p-6 sm:p-8 text-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#A97A55] via-[#D2B08A] to-[#009767]" />

          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#009767] flex items-center justify-center mx-auto mb-3 shadow-inner">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#A97A55] bg-[#F4EEE7] px-3 py-1 rounded-full mb-2">
            Order Confirmed
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#2F2622]">
            Thank You, {order.customerName}!
          </h2>
          <p className="text-xs sm:text-sm text-[#3B312C]/75 mt-1">
            Your order has been transmitted directly to our kitchen.
          </p>

          <div className="mt-5 inline-flex flex-col sm:flex-row items-center gap-3 bg-[#F4EEE7] border border-[#E8D8C6] px-5 py-3 rounded-2xl">
            <div className="text-center sm:text-left">
              <span className="text-[10px] uppercase tracking-wider text-[#3B312C]/60 block font-semibold">
                Order Identifier
              </span>
              <span className="text-xl font-bold font-serif text-[#A97A55] tracking-wide">
                #{order.orderNumber}
              </span>
            </div>
            <div className="hidden sm:block w-px h-8 bg-[#E8D8C6]" />
            <div className="text-center sm:text-left">
              <span className="text-[10px] uppercase tracking-wider text-[#3B312C]/60 block font-semibold">
                Dining Location
              </span>
              <span className="text-sm font-bold text-[#2F2622]">
                {order.orderType === 'dine-in' ? `Dine-in • ${order.tableNumber || 'Table 1'}` : 'Takeaway / Parcel'}
              </span>
            </div>
          </div>
        </div>

        {/* Live Order Tracker */}
        <div className="bg-white rounded-3xl border border-[#E8D8C6] p-6 sm:p-7 shadow-xs">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#A97A55] mb-5 flex items-center justify-between">
            <span>Kitchen Preparation Progress</span>
            <span className="text-[11px] font-normal text-stone-500 normal-case">
              Auto-updates every 10s
            </span>
          </h3>

          {isCancelled ? (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-center">
              <span className="font-bold text-sm">Order Cancelled</span>
              <p className="text-xs mt-1">Please consult our restaurant staff at the counter for assistance.</p>
            </div>
          ) : (
            <div className="relative">
              {/* Progress Line */}
              <div className="hidden sm:block absolute top-4 left-6 right-6 h-1 bg-stone-200 z-0">
                <div
                  className="h-full bg-[#009767] transition-all duration-700"
                  style={{ width: `${(currentStep / (statusSteps.length - 1)) * 100}%` }}
                />
              </div>

              {/* Steps Icons */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative z-10">
                {statusSteps.map((step, idx) => {
                  const isDone = idx <= currentStep;
                  const isCurrent = idx === currentStep;

                  return (
                    <div key={idx} className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-xs ${
                          isDone
                            ? 'bg-[#009767] text-white ring-4 ring-emerald-100'
                            : 'bg-white border-2 border-stone-300 text-stone-400'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                      </div>
                      <div>
                        <span
                          className={`block text-xs font-bold leading-tight ${
                            isCurrent ? 'text-[#009767]' : isDone ? 'text-[#2F2622]' : 'text-stone-400'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span className="text-[10px] text-stone-500 hidden sm:block mt-0.5">
                          {step.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Itemized Order Receipt */}
        <div className="bg-white rounded-3xl border border-[#E8D8C6] p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8D8C6] pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#A97A55]">
              Receipt Summary
            </h3>
            <span className="text-xs text-stone-500">
              {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className="divide-y divide-[#E8D8C6]/60">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3 text-xs sm:text-sm">
                <div>
                  <div className="font-bold text-[#2F2622]">
                    <span className="text-[#A97A55] font-serif font-bold mr-1.5">{item.quantity}x</span>
                    {item.name}
                  </div>
                  {item.selectedOptions && item.selectedOptions.length > 0 && (
                    <div className="text-[11px] text-stone-500 mt-0.5 pl-5">
                      {item.selectedOptions.map(o => o.optionName).join(', ')}
                    </div>
                  )}
                  {item.specialInstructions && (
                    <div className="text-[11px] text-stone-500 italic mt-0.5 pl-5">
                      "{item.specialInstructions}"
                    </div>
                  )}
                </div>
                <div className="font-serif font-bold text-[#2F2622] whitespace-nowrap">
                  ₹{Number(item.itemTotal).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="pt-3 border-t border-[#E8D8C6] space-y-2 text-xs sm:text-sm text-[#3B312C]/80">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-[#2F2622]">₹{Number(order.subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>GST & Taxes (5%)</span>
              <span className="font-semibold text-[#2F2622]">₹{Number(order.taxAmount).toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-[#E8D8C6] flex justify-between items-baseline text-base font-bold text-[#2F2622]">
              <span>Grand Total</span>
              <span className="font-serif text-xl text-[#A97A55]">
                ₹{Number(order.totalAmount).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/"
            className="flex-1 py-3 px-5 rounded-full bg-[#A97A55] hover:bg-[#8E643F] text-white font-bold text-xs sm:text-sm text-center shadow-md transition"
          >
            Explore More Burgers & Beverages
          </Link>
          <button
            onClick={() => window.print()}
            className="py-3 px-5 rounded-full bg-white border border-[#E8D8C6] hover:bg-stone-50 text-[#2F2622] font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer shadow-2xs"
          >
            <Printer className="w-4 h-4 text-[#A97A55]" />
            <span>Print Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
}
