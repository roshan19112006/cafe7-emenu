'use client';

import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Clock, MapPin, ArrowLeft, RefreshCw, Printer } from 'lucide-react';
import { Order, OrderStatus } from '@/types/cafe7';

interface AsproOrderConfirmedProps {
  order: Order;
  onOrderMore: () => void;
}

export const AsproOrderConfirmed: React.FC<AsproOrderConfirmedProps> = ({
  order: initialOrder,
  onOrderMore,
}) => {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#A97A55', '#D2B08A', '#2F2622', '#009767'],
      });
    } catch {}

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${order.id}`);
        const data = await res.json();
        if (res.ok && data.success && data.order) {
          setOrder(data.order);
        }
      } catch {}
    }, 10000);

    return () => clearInterval(interval);
  }, [order.id]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/orders/${order.id}`);
      const data = await res.json();
      if (res.ok && data.success && data.order) {
        setOrder(data.order);
      }
    } catch {} finally {
      setIsRefreshing(false);
    }
  };

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 0;
      case 'accepted': return 1;
      case 'preparing': return 2;
      case 'ready': return 3;
      case 'completed': return 4;
      default: return 0;
    }
  };

  const currentStep = getStepIndex(order.status);
  const statusLabels = ['Received', 'Accepted', 'Preparing', 'Ready', 'Completed'];

  return (
    <div className="pb-24">
      {/* Sticky Header */}
      <div className="sticky top-12 z-20 bg-[#FCF7EC] border-b border-[#E8D5B7] shadow-2xs">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between">
          <button
            onClick={onOrderMore}
            className="w-8 h-8 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] text-[#5B3A12] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h2 className="text-sm sm:text-base font-bold font-serif text-[#91540A]">Order Confirmation</h2>

          <button
            onClick={handleManualRefresh}
            className="text-[#7A6144] hover:text-[#91540A] transition-colors cursor-pointer"
            title="Refresh status"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 sm:p-6 md:grid md:grid-cols-12 md:gap-6 md:items-start space-y-4 md:space-y-0">
        <div className="md:col-span-7 space-y-4">
          {/* Confirmed Banner */}
          <div className="bg-white rounded-2xl border border-[#E8D5B7] p-5 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#009767] flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A15E06] bg-[#F3DDB9] px-2.5 py-0.5 rounded-full inline-block mb-1">
              Order Transmitted
            </span>

            <h3 className="text-lg font-bold font-serif text-[#91540A]">
              Thank You, {order.customerName}!
            </h3>
            <p className="text-xs text-[#6F583D] mt-0.5">
              Your order has been sent directly to the Cafe 7 kitchen.
            </p>

            <div className="mt-4 p-3 rounded-xl bg-[#F6EDE0] border border-[#E8D5B7] flex items-center justify-around text-center">
              <div>
                <span className="text-[10px] text-[#7A6144] uppercase font-semibold block">Order ID</span>
                <span className="text-base font-bold font-serif text-[#C47709]">#{order.orderNumber}</span>
              </div>
              <div className="w-px h-6 bg-stone-300" />
              <div>
                <span className="text-[10px] text-stone-500 uppercase font-semibold block">Dining Option</span>
                <span className="text-xs font-bold text-[#2F2622]">
                  {order.orderType === 'dine-in' ? (order.tableNumber || 'Table 1') : 'Takeaway'}
                </span>
              </div>
            </div>
          </div>

          {/* 5-Step Progress Tracker */}
          <div className="bg-white rounded-2xl border border-[#E8D8C6] p-4 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A97A55] mb-3">
              Kitchen Preparation Status
            </h4>

            <div className="grid grid-cols-5 gap-1 text-center">
              {statusLabels.map((label, idx) => {
                const isDone = idx <= currentStep;
                const isCurrent = idx === currentStep;

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mb-1 transition-all ${
                        isDone
                          ? 'bg-[#009767] text-white shadow-xs'
                          : 'bg-stone-200 text-stone-500'
                      }`}
                    >
                      {isDone ? '✓' : idx + 1}
                    </div>
                    <span
                      className={`text-[9px] font-bold truncate max-w-full ${
                        isCurrent ? 'text-[#009767]' : isDone ? 'text-[#2F2622]' : 'text-stone-400'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Itemized Summary */}
          <div className="bg-white rounded-2xl border border-[#E8D8C6] p-4 shadow-xs space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A97A55] border-b border-[#E8D8C6]/60 pb-2">
              Itemized Receipt
            </h4>

            <div className="divide-y divide-stone-100 text-xs">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-2 flex justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[#2F2622]">
                      <span className="font-serif text-[#A97A55] mr-1">{item.quantity}x</span>
                      {item.name}
                    </div>
                    {item.selectedOptions && item.selectedOptions.length > 0 && (
                      <div className="text-[10px] text-stone-500">
                        {item.selectedOptions.map(o => o.optionName).join(', ')}
                      </div>
                    )}
                  </div>
                  <div className="font-serif font-bold text-[#2F2622]">
                    ₹{Number(item.itemTotal).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#E8D8C6] space-y-1 text-xs">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span>₹{Number(order.subtotal).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Taxes & GST (5%)</span>
                <span>₹{Number(order.taxAmount).toFixed(2)}</span>
              </div>
              <div className="pt-1 border-t border-[#E8D8C6] flex justify-between font-bold text-sm text-[#2F2622]">
                <span>Grand Total</span>
                <span className="font-serif text-base text-[#A97A55]">
                  ₹{Number(order.totalAmount).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Waiter QR Code + Actions */}
        <div className="md:col-span-5 md:sticky md:top-28 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E8D8C6] p-5 text-center shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-[#A97A55] uppercase tracking-wider">
              Table Verification QR
            </h4>
            <p className="text-[11px] text-stone-500">
              Show this QR code to the waiter if requested for verification:
            </p>

            <div className="py-2 flex justify-center">
              <div className="p-3 bg-white border border-stone-200 rounded-xl shadow-2xs inline-block">
                <QRCodeSVG
                  value={`CAFE7-ORDER-${order.orderNumber}-${order.id}`}
                  size={150}
                  level="M"
                />
              </div>
            </div>

            <p className="text-[10px] text-stone-400 font-mono">
              {order.orderNumber} • {order.customerPhone}
            </p>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={onOrderMore}
              className="w-full py-3 rounded-full bg-[#C47709] hover:bg-[#A66206] text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
            >
              Order More Items
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-full border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#A97A55]" />
              <span>Print Receipt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
