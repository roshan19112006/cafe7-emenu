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
  const { totalItemCount } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 transition-opacity duration-150"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 left-0 max-w-[280px] w-full bg-[#FDFBF6] text-[#3D2A15] shadow-2xl flex flex-col justify-between z-10 border-r border-[#E8D5B7]">
        <div>
          {/* Top Brand Block */}
          <div className="p-5 bg-[#FCF7EC] text-[#3D2A15] border-b border-[#E8D5B7] flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <div className="relative w-8 h-8 shrink-0">
                  <Image
                    src="/images/cafe7-logo.webp"
                    alt="Cafe 7 Logo"
                    fill
                    className="object-contain"
                    onError={(e: any) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <span className="font-serif font-bold text-lg tracking-[0.18em] text-[#9A5C08] leading-none">
                  CAFÉ 7
                </span>
              </div>
              <p className="text-[10px] text-[#A15E06] tracking-wider uppercase font-semibold">
                Premium Digital EMenu
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-[#F3E7D2] hover:bg-[#EBDCB8] border border-[#E3CAA5] flex items-center justify-center text-[#5B3A12] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="mt-4 divide-y divide-[#E8D5B7]/60">
            <button
              onClick={() => {
                onSelectMenu();
                onClose();
              }}
              className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#5B3A12] hover:bg-[#F6EDE0] transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F3DDB9] text-[#9A5C08] flex items-center justify-center border border-[#E4C89A]">
                  <Utensils className="w-4 h-4" />
                </div>
                <span>Digital Menu</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#A58964]" />
            </button>

            <button
              onClick={() => {
                onOpenCart();
                onClose();
              }}
              className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#5B3A12] hover:bg-[#F6EDE0] transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#C47709] text-white flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <span>My Cart</span>
              </div>
              {totalItemCount > 0 && (
                <span className="text-xs bg-[#C47709] text-white font-bold px-2 py-0.5 rounded-full">
                  {totalItemCount}
                </span>
              )}
            </button>

            <Link
              href="/admin/login"
              onClick={onClose}
              className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#5B3A12] hover:bg-[#F6EDE0] transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F3E7D2] text-[#7A5934] flex items-center justify-center border border-[#E3CAA5]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>Staff Portal</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#A58964]" />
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
