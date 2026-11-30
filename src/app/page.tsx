'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { MenuCategoryType, MenuItem } from '@/types/cafe7';
import { Header } from '@/components/Header';
import { CategoryPills } from '@/components/CategoryPills';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { MenuSelectionModal } from '@/components/MenuSelectionModal';
import { CartDrawer } from '@/components/CartDrawer';
import { FloatingCartBar } from '@/components/FloatingCartBar';
import { useCart } from '@/context/CartContext';
import { Sparkles, Utensils, Coffee, AlertCircle } from 'lucide-react';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryType>('burgers');
  const [activeSubcategory, setActiveSubcategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  // Menu Selection Modal State
  const [isMenuSelectorOpen, setIsMenuSelectorOpen] = useState<boolean>(true);

  // Product Detail Modal State
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);

  // Products from API
  const [products, setProducts] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch menu products from API
  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/menu');
        const data = await res.json();
        if (data.success && data.products) {
          setProducts(data.products);
        }
      } catch (err) {
        console.error('Error loading menu:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  // Handle menu selection from popup
  const handleSelectMenuCategory = (cat: MenuCategoryType) => {
    setActiveCategory(cat);
    setActiveSubcategory('all');
    setIsMenuSelectorOpen(false);
  };

  // Subcategories definition based on active category
  const burgerSubcategories = [
    { id: 'all', name: 'All Burgers' },
    { id: 'chicken-crunch', name: 'Chicken Crunch' },
    { id: 'grilled-chicken', name: 'Gourmet Grilled' },
    { id: 'veg-burgers', name: 'Veg Delight' },
  ];

  const beverageSubcategories = [
    { id: 'all', name: 'All Beverages' },
    { id: 'hot-coffee', name: 'Hot Coffee' },
    { id: 'cold-coffee', name: 'Cold Coffee' },
    { id: 'milkshakes', name: 'Milkshakes' },
    { id: 'mojitos', name: 'Mojitos' },
    { id: 'fresh-juices', name: 'Fresh Juices & Coolers' },
    { id: 'iced-tea', name: 'Iced Tea' },
    { id: 'soft-drinks', name: 'Soft Drinks & Sodas' },
  ];

  const currentSubcategories = activeCategory === 'burgers' ? burgerSubcategories : beverageSubcategories;

  // Filter products by category, subcategory, search, dietary
  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      // 1. Category filter (Burgers vs Beverages)
      if (item.category !== activeCategory) return false;

      // 2. Subcategory filter
      if (activeSubcategory !== 'all' && item.subCategoryId !== activeSubcategory) {
        return false;
      }

      // 3. Dietary filter
      if (dietaryFilter === 'veg' && !item.isVeg) return false;
      if (dietaryFilter === 'non-veg' && item.isVeg) return false;

      // 4. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = (item.description || '').toLowerCase().includes(q);
        const matchesSub = (item.subCategory || '').toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesSub) return false;
      }

      return true;
    });
  }, [products, activeCategory, activeSubcategory, dietaryFilter, searchQuery]);

  const handleOpenDetails = (prod: MenuItem) => {
    setSelectedProduct(prod);
    setIsDetailOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3B312C] flex flex-col justify-between">
      {/* 1. Header with brand logo, Category Toggle (Burgers/Beverages), Search & Veg Filter */}
      <Header
        activeCategory={activeCategory}
        onCategoryChange={cat => {
          setActiveCategory(cat);
          setActiveSubcategory('all');
        }}
        onOpenMenuSelector={() => setIsMenuSelectorOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        dietaryFilter={dietaryFilter}
        onDietaryFilterChange={setDietaryFilter}
      />

      {/* 2. Subcategory Pills */}
      <CategoryPills
        subcategories={currentSubcategories.map(sub => ({
          ...sub,
          count: sub.id === 'all'
            ? products.filter(p => p.category === activeCategory).length
            : products.filter(p => p.category === activeCategory && p.subCategoryId === sub.id).length,
        }))}
        activeSubcategory={activeSubcategory}
        onSelectSubcategory={setActiveSubcategory}
      />

      {/* 3. Hero / Category Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-2 w-full">
        <div className="relative rounded-2xl overflow-hidden bg-[#2F2622] text-white p-5 sm:p-7 shadow-sm border border-[#E8D8C6]">
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#D2B08A] text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {activeCategory === 'burgers' ? 'Artisan Brioche Burgers' : 'Craft Sips & Brews'}
            </span>
            <h2 className="text-xl sm:text-3xl font-bold font-serif tracking-tight text-white">
              {activeCategory === 'burgers' ? 'CAFE 7 GOURMET BURGERS' : 'CAFE 7 ARTISAN BEVERAGES'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 mt-1.5 leading-relaxed">
              {activeCategory === 'burgers'
                ? 'Handcrafted crispy chicken breast patties, flame-grilled creations & artisanal vegetarian brioche burgers.'
                : 'Signature espresso brews, rich thickshakes, fruit coolers, iced teas & sparkling mojitos.'}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full flex-1">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 rounded-full border-3 border-[#A97A55]/30 border-t-[#A97A55] animate-spin mb-3" />
            <p className="text-xs font-bold text-[#A97A55] tracking-wider uppercase">Loading Menu...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-3xl border border-[#E8D8C6] p-8 max-w-md mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#F4EEE7] flex items-center justify-center mx-auto text-[#A97A55] mb-3">
              <AlertCircle className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold font-serif text-[#2F2622]">No Menu Items Found</h3>
            <p className="text-xs text-[#3B312C]/70 mt-1">
              Try adjusting your dietary filter or search terms.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setActiveSubcategory('all');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#A97A55] text-white text-xs font-semibold hover:bg-[#8E643F] transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pb-24">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={handleOpenDetails}
              />
            ))}
          </div>
        )}
      </main>

      {/* 5. Footer */}
      <footer className="bg-[#2F2622] text-[#E8D8C6] border-t border-[#A97A55]/30 py-8 px-4 sm:px-6 text-center text-xs mt-12">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex justify-center">
            <div className="relative w-28 h-10">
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
          </div>
          <p className="text-stone-300 max-w-md mx-auto">
            No. 7, Arcot Road, Valasaravakkam, Chennai 600087 • Ph: +91 72006 99989
          </p>
          <p className="text-[11px] text-stone-500">
            © {new Date().getFullYear()} Cafe 7 Premium Dining. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating Bottom Cart Bar */}
      <FloatingCartBar />

      {/* Shared Cart Drawer */}
      <CartDrawer />

      {/* Product Customization & Details Popup */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedProduct(null);
        }}
      />

      {/* INITIAL MENU SELECTION POPUP: SELECT MENU (BURGERS vs BEVERAGES ONLY) */}
      <MenuSelectionModal
        isOpen={isMenuSelectorOpen}
        onSelect={handleSelectMenuCategory}
        onClose={() => setIsMenuSelectorOpen(false)}
        selectedCategory={activeCategory}
      />
    </div>
  );
}
