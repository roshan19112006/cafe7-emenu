'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import Image from 'next/image';
import { MenuCategoryType, MenuItem, Order } from '@/types/cafe7';
import { AsproHeader } from '@/components/aspro/AsproHeader';
import { AsproDrawer } from '@/components/aspro/AsproDrawer';
import { AsproSelectMenuModal } from '@/components/aspro/AsproSelectMenuModal';
import { AsproCategoryGrid, AsproCategoryItem } from '@/components/aspro/AsproCategoryGrid';
import { AsproProductGrid } from '@/components/aspro/AsproProductGrid';
import { AsproProductDetail } from '@/components/aspro/AsproProductDetail';
import { AsproCartView } from '@/components/aspro/AsproCartView';
import { AsproCheckoutView } from '@/components/aspro/AsproCheckoutView';
import { AsproOrderConfirmed } from '@/components/aspro/AsproOrderConfirmed';
import { Sparkles, Utensils, Coffee } from 'lucide-react';

type AsproView =
  | 'landing'
  | 'categories'
  | 'products'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'order-confirmed';

export default function AsproMenuPage() {
  const [currentView, setCurrentView] = useState<AsproView>('landing');
  const [activeCategoryType, setActiveCategoryType] = useState<MenuCategoryType>('savories');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>('chicken-crunch');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Modals & Drawers
  const [isSelectMenuOpen, setIsSelectMenuOpen] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Menu items from API
  const [products, setProducts] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const lastPayloadRef = useRef<string>('');

  useEffect(() => {
    let active = true;

    async function loadMenu() {
      try {
        const res = await fetch(`/api/menu?t=${Date.now()}`, { cache: 'no-store' });
        const raw = await res.text();
        if (!active || raw === lastPayloadRef.current) return;

        const data = JSON.parse(raw);
        if (data.success && data.products) {
          lastPayloadRef.current = raw;
          setProducts(data.products);
          setSelectedProduct(prev =>
            prev ? data.products.find((p: MenuItem) => p.id === prev.id) || prev : null
          );
        }
      } catch (err) {
        console.error('Failed to load menu items:', err);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMenu();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        loadMenu();
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'cafe7-menu-updated') {
        loadMenu();
      }
    };

    window.addEventListener('focus', loadMenu);
    window.addEventListener('storage', handleStorage);
    document.addEventListener('visibilitychange', handleVisibility);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('cafe7-menu-sync');
      channel.onmessage = () => {
        loadMenu();
      };
    }

    const pollInterval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        loadMenu();
      }
    }, 10000);

    return () => {
      active = false;
      window.removeEventListener('focus', loadMenu);
      window.removeEventListener('storage', handleStorage);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (channel) channel.close();
      clearInterval(pollInterval);
    };
  }, []);

  const getCategoryCover = useCallback(
    (subCatId: string, fallbackImg: string) => {
      const updatedOrCustomItem = products.find(
        p =>
          p.subCategoryId === subCatId &&
          (p.updatedAt ||
            p.image?.startsWith('/api/uploads/') ||
            p.image?.startsWith('/uploads/') ||
            p.image?.startsWith('data:') ||
            p.image?.startsWith('http'))
      );
      return updatedOrCustomItem ? updatedOrCustomItem.image : fallbackImg;
    },
    [products]
  );

  // Category definitions for Aspro Category Grid (memoized)
  const savoryCategories: AsproCategoryItem[] = useMemo(() => [
    {
      id: 'chicken-crunch',
      name: 'Chicken Crunch Burgers',
      image: getCategoryCover('chicken-crunch', '/images/hero_burger.webp'),
      count: products.filter(p => (p.category === 'savories' || p.category === 'burgers') && p.subCategoryId === 'chicken-crunch').length,
    },
    {
      id: 'grilled-chicken',
      name: 'Gourmet Grilled Burgers',
      image: getCategoryCover('grilled-chicken', '/images/items/signature-grilled-burger.webp'),
      count: products.filter(p => (p.category === 'savories' || p.category === 'burgers') && p.subCategoryId === 'grilled-chicken').length,
    },
    {
      id: 'veg-burgers',
      name: 'Veg Delight Burgers',
      image: getCategoryCover('veg-burgers', '/images/items/panner-burger.webp'),
      count: products.filter(p => (p.category === 'savories' || p.category === 'burgers') && p.subCategoryId === 'veg-burgers').length,
    },
    {
      id: 'wraps',
      name: 'Wraps & Shawarma',
      image: getCategoryCover('wraps', '/images/items/persian-shawarma-wrap.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'wraps').length,
    },
    {
      id: 'appetizers',
      name: 'Appetizers & Starters',
      image: getCategoryCover('appetizers', '/images/items/paneer-fire-bites.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'appetizers').length,
    },
    {
      id: 'chicken-wings',
      name: 'Crispy Wings',
      image: getCategoryCover('chicken-wings', '/images/items/volcano-peri-peri-wings.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'chicken-wings').length,
    },
    {
      id: 'chicken-tenders',
      name: 'Chicken Tenders',
      image: getCategoryCover('chicken-tenders', '/images/items/seoul-spice-tender.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'chicken-tenders').length,
    },
    {
      id: 'fries',
      name: 'Fries & Loaded Fries',
      image: getCategoryCover('fries', '/images/items/volcano-spicy-loaded-fries.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'fries').length,
    },
    {
      id: 'combos',
      name: 'Chef Combos & Meals',
      image: getCategoryCover('combos', '/images/hero_burger.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'combos').length,
    },
  ], [products, getCategoryCover]);

  const beverageCategories: AsproCategoryItem[] = useMemo(() => [
    {
      id: 'hot-coffee',
      name: 'Hot & Cold Coffee',
      image: getCategoryCover('hot-coffee', '/images/items/cappuccino.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'hot-coffee').length,
    },
    {
      id: 'milkshakes',
      name: 'Signature Milkshakes',
      image: getCategoryCover('milkshakes', '/images/items/vanilla-velvet-milkshake.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'milkshakes').length,
    },
    {
      id: 'mojitos',
      name: 'Sparkling Mojitos',
      image: getCategoryCover('mojitos', '/images/items/classic-mint-mojito.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'mojitos').length,
    },
    {
      id: 'fresh-juices',
      name: 'Fresh Juices & Coolers',
      image: getCategoryCover('fresh-juices', '/images/items/classic-citrus-lemonade.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'fresh-juices').length,
    },
    {
      id: 'iced-tea',
      name: 'Artisan Iced Tea',
      image: getCategoryCover('iced-tea', '/images/items/peach-breeze-iced-tea.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'iced-tea').length,
    },
    {
      id: 'soft-drinks',
      name: 'Chilled Soft Drinks',
      image: getCategoryCover('soft-drinks', '/images/items/chilled-beverages.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'soft-drinks').length,
    },
  ], [products, getCategoryCover]);

  // Current categories to show
  const currentCategoryList =
    activeCategoryType === 'beverages' ? beverageCategories : savoryCategories;

  // Products under the active subcategory
  const currentSubcategoryProducts = useMemo(() => {
    return products.filter(
      p =>
        (p.category === activeCategoryType ||
          (activeCategoryType === 'savories' && p.category === 'burgers')) &&
        p.subCategoryId === selectedSubcategoryId
    );
  }, [products, activeCategoryType, selectedSubcategoryId]);

  // Current subcategory name
  const currentSubcategoryTitle = useMemo(() => {
    const found = currentCategoryList.find(c => c.id === selectedSubcategoryId);
    return found ? found.name : 'Menu Items';
  }, [currentCategoryList, selectedSubcategoryId]);

  const scrollTop = () => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Handle Menu selection from modal
  const handleSelectMenu = (category: MenuCategoryType) => {
    setActiveCategoryType(category);
    setIsSelectMenuOpen(false);
    setCurrentView('categories');
    scrollTop();
  };

  // Handle Category click from 2-col grid
  const handleSelectCategory = (subcategoryId: string) => {
    setSelectedSubcategoryId(subcategoryId);
    setCurrentView('products');
    scrollTop();
  };

  // Handle Product click
  const handleSelectProduct = (product: MenuItem) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    scrollTop();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3B312C] flex flex-col relative overflow-x-clip selection:bg-[#A97A55] selection:text-white">
      {/* Main Responsive Shell (Full-width Phone + Centered Max-Width Desktop) */}
      <div className="relative z-10 w-full min-h-screen bg-[#FAF8F4] flex flex-col justify-between">
        {/* 1. Fixed Top Header */}
        <AsproHeader
          onToggleDrawer={() => setIsDrawerOpen(prev => !prev)}
          isDrawerOpen={isDrawerOpen}
          onOpenCart={() => {
            setCurrentView('cart');
            scrollTop();
          }}
          onQuickSelectMenu={handleSelectMenu}
          activeCategoryType={activeCategoryType}
        />

        {/* 2. Slide-out Navigation Drawer */}
        <AsproDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onSelectMenu={() => {
            setIsSelectMenuOpen(true);
            setCurrentView('landing');
          }}
          onOpenCart={() => setCurrentView('cart')}
        />

        {/* 3. Main Views Content */}
        <div className="pt-12 flex-1">
          {/* VIEW: LANDING PAGE (Aspro Style with Centered "Menu" button) */}
          {currentView === 'landing' && (
            <div className="relative min-h-[calc(100vh-48px)] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
              <div className="absolute inset-0 z-0 opacity-15">
                <Image
                  src="/images/hero_burger.webp"
                  alt="Background"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="relative z-10 max-w-xs mx-auto space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <div className="relative w-11 h-11 shrink-0">
                    <Image
                      src="/images/cafe7-logo.webp"
                      alt="Cafe 7 Logo"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                  <span className="text-2xl sm:text-3xl font-semibold font-serif tracking-[0.2em] text-[#2F2622]">
                    CAFE 7
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE7] border border-[#E8D8C6] text-[#A97A55] text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Digital EMenu Experience</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold font-serif text-[#2F2622] leading-tight">
                  Freshly Crafted.<br />Served with Care.
                </h1>

                {/* Aspro Floating Menu Button */}
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => setIsSelectMenuOpen(true)}
                    className="w-48 h-14 rounded-full bg-white hover:bg-[#A97A55] text-[#2F2622] hover:text-white border-2 border-[#A97A55] font-serif font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center mx-auto"
                  >
                    <span>Menu</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: CATEGORIES GRID (Aspro 2-column cards) */}
          {currentView === 'categories' && (
            <AsproCategoryGrid
              categoryType={activeCategoryType}
              categories={currentCategoryList}
              onSelectCategory={handleSelectCategory}
              onBackToMenuSelect={() => setIsSelectMenuOpen(true)}
            />
          )}

          {/* VIEW: PRODUCTS LISTING (Aspro 2-column item grid with price & + button) */}
          {currentView === 'products' && (
            <AsproProductGrid
              categoryTitle={currentSubcategoryTitle}
              products={currentSubcategoryProducts}
              onSelectProduct={handleSelectProduct}
              onBackToCategories={() => setCurrentView('categories')}
              allCategories={currentCategoryList}
              activeCategoryId={selectedSubcategoryId}
              onSwitchCategory={setSelectedSubcategoryId}
            />
          )}

          {/* VIEW: PRODUCT DETAIL (Aspro large image, stepper pill, chip extras, and sibling carousel) */}
          {currentView === 'product-detail' && selectedProduct && (
            <AsproProductDetail
              product={selectedProduct}
              siblingProducts={currentSubcategoryProducts}
              onSelectSibling={handleSelectProduct}
              onBackToGrid={() => setCurrentView('products')}
            />
          )}

          {/* VIEW: CART (Aspro grouped cards, comments, total block, checkout) */}
          {currentView === 'cart' && (
            <AsproCartView
              onBackToMenu={() => setCurrentView('categories')}
              onProceedToCheckout={() => setCurrentView('checkout')}
            />
          )}

          {/* VIEW: CHECKOUT */}
          {currentView === 'checkout' && (
            <AsproCheckoutView
              onBackToCart={() => setCurrentView('cart')}
              onOrderPlaced={order => {
                setConfirmedOrder(order);
                setCurrentView('order-confirmed');
              }}
            />
          )}

          {/* VIEW: ORDER CONFIRMED (Aspro waiter QR code and live tracking) */}
          {currentView === 'order-confirmed' && confirmedOrder && (
            <AsproOrderConfirmed
              order={confirmedOrder}
              onOrderMore={() => {
                setIsSelectMenuOpen(true);
                setCurrentView('categories');
              }}
            />
          )}
        </div>

        {/* 4. Aspro Select Menu Modal Dialog (Burgers vs Beverages ONLY) */}
        <AsproSelectMenuModal
          isOpen={isSelectMenuOpen}
          onSelect={handleSelectMenu}
          onClose={() => {
            setIsSelectMenuOpen(false);
            if (currentView === 'landing') {
              setCurrentView('categories');
            }
          }}
        />
      </div>
    </div>
  );
}
