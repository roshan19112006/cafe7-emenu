'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Utensils, Coffee, ShoppingBag, ShieldCheck, MapPin, Phone, Instagram, ArrowRight, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface AsproDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMenu: () => void;
  onOpenCart: () => void;
}

export const AsproDrawer: React.FC<AsproDrawerProps> = ({
  isOpen,
  onClose,
  onSelectMenu,
  onOpenCart,
}) => {
  const { totalItemCount, tableNumber } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 left-0 max-w-[280px] w-full bg-[#FAF8F4] text-[#3B312C] shadow-2xl flex flex-col justify-between z-10 border-r border-[#E8D8C6] animate-in slide-in-from-left duration-300">
        <div>
          {/* Top Brand Block */}
          <div className="p-5 bg-[#2F2622] text-white border-b border-[#A97A55]/30 flex items-center justify-between">
            <div>
              <div className="relative w-28 h-8 mb-1">
                <Image
                  src="/images/cafe7-logo.webp"
                  alt="Cafe 7"
                  fill
                  className="object-contain"
                  onError={(e: any) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <p className="text-[10px] text-[#D2B08A] tracking-wider uppercase font-semibold">
                Premium Digital EMenu
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Table Info Pill */}
          {tableNumber && (
            <div className="mx-4 mt-4 p-2.5 rounded-xl bg-[#F4EEE7] border border-[#E8D8C6] flex items-center gap-2 text-xs text-[#2F2622]">
              <MapPin className="w-4 h-4 text-[#A97A55]" />
              <div>
                <span className="text-[10px] uppercase text-stone-500 font-bold block">Current Location</span>
                <span className="font-bold text-xs">{tableNumber}</span>
              </div>
            </div>
          )}

          {/* Navigation Links (Aspro style) */}
          <div className="mt-4 divide-y divide-[#E8D8C6]/60">
            <button
              onClick={() => {
                onSelectMenu();
                onClose();
              }}
              className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#2F2622] hover:bg-[#F4EEE7] transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#2F2622] text-[#D2B08A] flex items-center justify-center">
                  <Utensils className="w-4 h-4" />
                </div>
                <span>Digital Menu</span>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-400" />
            </button>

            <button
              onClick={() => {
                onOpenCart();
                onClose();
              }}
              className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#2F2622] hover:bg-[#F4EEE7] transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#A97A55] text-white flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <span>My Cart</span>
              </div>
              {totalItemCount > 0 && (
                <span className="text-xs bg-[#E70044] text-white font-bold px-2 py-0.5 rounded-full">
                  {totalItemCount}
                </span>
              )}
            </button>

            <Link
              href="/admin/login"
              onClick={onClose}
              className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#2F2622] hover:bg-[#F4EEE7] transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-stone-200 text-stone-700 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>Staff Portal</span>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-400" />
            </Link>
          </div>
        </div>

        {/* Footer & Socials */}
        <div className="p-5 border-t border-[#E8D8C6] bg-white text-xs text-stone-500 space-y-3">
          <div className="flex items-center gap-2 text-[11px] text-[#3B312C]/80">
            <Phone className="w-3.5 h-3.5 text-[#A97A55]" />
            <span>+91 72006 99989</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#3B312C]/80">
            <MapPin className="w-3.5 h-3.5 text-[#A97A55]" />
            <span className="truncate">Valasaravakkam, Chennai</span>
          </div>

          <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400">
            <span>Powered by Cafe 7 EMenu</span>
            <span>v2.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};
