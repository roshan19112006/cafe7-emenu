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
import { ChevronRight } from 'lucide-react';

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
  const [isSelectMenuOpen, setIsSelectMenuOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Menu items from API
  const [products, setProducts] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const lastPayloadRef = useRef<string>('');
  const productsRef = useRef<MenuItem[]>([]);

  useEffect(() => {
    productsRef.current = products;
  }, [products]);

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
          const activeProducts = data.products.filter((p: MenuItem) => p.isAvailable !== false);
          setProducts(activeProducts);
          setSelectedProduct(prev =>
            prev ? activeProducts.find((p: MenuItem) => p.id === prev.id) || prev : null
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
      image: getCategoryCover('chicken-crunch', '/images/items/classic-big-crunch-burger.webp'),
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
      name: 'Fries',
      image: getCategoryCover('fries', '/images/items/classic-salted-fries.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'fries').length,
    },
    {
      id: 'loaded-fries',
      name: 'Loaded Fries',
      image: getCategoryCover('loaded-fries', '/images/items/cafe-7-loaded-fries.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'loaded-fries').length,
    },
    {
      id: 'combos',
      name: 'Combos',
      image: getCategoryCover('combos', '/images/items/combo-fries-soft-drink.webp'),
      count: products.filter(p => p.category === 'savories' && p.subCategoryId === 'combos').length,
    },
  ], [products, getCategoryCover]);

  const beverageCategories: AsproCategoryItem[] = useMemo(() => [
    {
      id: 'hot-coffee',
      name: 'Hot & Cold Coffee',
      image: getCategoryCover('hot-coffee', '/images/items/americano.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'hot-coffee').length,
    },
    {
      id: 'iced-tea',
      name: 'Iced Tea',
      image: getCategoryCover('iced-tea', '/images/items/classic-lemon-iced-tea.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'iced-tea').length,
    },
    {
      id: 'milkshakes',
      name: 'Signature Milk Shakes',
      image: getCategoryCover('milkshakes', '/images/items/vanilla-velvet-milkshake.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'milkshakes').length,
    },
    {
      id: 'lemonades',
      name: 'Lemonade',
      image: getCategoryCover('lemonades', '/images/items/classic-citrus-lemonade.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'lemonades').length,
    },
    {
      id: 'refreshers',
      name: 'Refreshers',
      image: getCategoryCover('refreshers', '/images/items/blue-angel.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'refreshers').length,
    },
    {
      id: 'mojitos',
      name: 'Mojitos',
      image: getCategoryCover('mojitos', '/images/items/classic-mint-mojito.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'mojitos').length,
    },
    {
      id: 'soft-drinks',
      name: 'Beverages',
      image: getCategoryCover('soft-drinks', '/images/items/mineral-water.webp'),
      count: products.filter(p => p.category === 'beverages' && p.subCategoryId === 'soft-drinks').length,
    },
  ], [products, getCategoryCover]);

  const dessertCategories: AsproCategoryItem[] = useMemo(() => [
    {
      id: 'ice-cream-delights',
      name: 'Ice Cream Delights',
      image: getCategoryCover('ice-cream-delights', '/images/items/dessert-affogato.webp'),
      count: products.filter(p => p.category === 'desserts' && p.subCategoryId === 'ice-cream-delights').length,
    },
    {
      id: 'brownie-sundaes',
      name: 'Brownie Sundaes',
      image: getCategoryCover('brownie-sundaes', '/images/items/dessert-brownie-sundae.webp'),
      count: products.filter(p => p.category === 'desserts' && p.subCategoryId === 'brownie-sundaes').length,
    },
    {
      id: 'cheesecake-bites',
      name: 'Cheesecake Bites',
      image: getCategoryCover('cheesecake-bites', '/images/items/dessert-strawberry-cheesecake.webp'),
      count: products.filter(p => p.category === 'desserts' && p.subCategoryId === 'cheesecake-bites').length,
    },
  ], [products, getCategoryCover]);

  // Current categories to show
  const currentCategoryList =
    activeCategoryType === 'beverages'
      ? beverageCategories
      : activeCategoryType === 'desserts'
      ? dessertCategories
      : savoryCategories;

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

  const scrollTop = useCallback(() => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Push browser history entries so mobile/browser Back steps back inside the menu instead of quitting the site
  const navigateToView = useCallback(
    (
      nextView: AsproView,
      opts?: {
        categoryType?: MenuCategoryType;
        subcategoryId?: string;
        product?: MenuItem | null;
        replace?: boolean;
      }
    ) => {
      const nextCat = opts?.categoryType ?? activeCategoryType;
      const nextSub = opts?.subcategoryId ?? selectedSubcategoryId;
      const nextProd = opts?.product !== undefined ? opts.product : selectedProduct;

      setActiveCategoryType(nextCat);
      setSelectedSubcategoryId(nextSub);
      if (opts?.product !== undefined) {
        setSelectedProduct(opts.product);
      }
      setCurrentView(nextView);
      setIsSelectMenuOpen(false);
      setIsDrawerOpen(false);

      if (typeof window !== 'undefined') {
        const statePayload = {
          cafe7View: nextView,
          categoryType: nextCat,
          subcategoryId: nextSub,
          productId: nextProd?.id ?? null,
        };
        if (opts?.replace) {
          window.history.replaceState(statePayload, '');
        } else {
          window.history.pushState(statePayload, '');
        }
      }
      scrollTop();
    },
    [activeCategoryType, selectedSubcategoryId, selectedProduct, scrollTop]
  );

  // Sync browser Back/Forward buttons with in-app view state
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!window.history.state?.cafe7View) {
      window.history.replaceState(
        {
          cafe7View: 'landing',
          categoryType: 'savories',
          subcategoryId: 'chicken-crunch',
          productId: null,
        },
        ''
      );
    }

    const handlePopState = (e: PopStateEvent) => {
      setIsDrawerOpen(false);
      setIsSelectMenuOpen(false);

      const st = e.state;
      if (!st || !st.cafe7View) {
        setCurrentView('landing');
        setSelectedProduct(null);
        scrollTop();
        return;
      }

      if (st.categoryType) setActiveCategoryType(st.categoryType);
      if (st.subcategoryId) setSelectedSubcategoryId(st.subcategoryId);

      if (st.productId) {
        const found = productsRef.current.find(p => p.id === st.productId) || null;
        setSelectedProduct(found);
        setCurrentView(found ? st.cafe7View : 'products');
      } else {
        setSelectedProduct(null);
        setCurrentView(st.cafe7View);
      }
      scrollTop();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollTop]);

  // Handle Menu selection from landing or header
  const handleSelectMenu = (category: MenuCategoryType) => {
    navigateToView('categories', {
      categoryType: category,
      product: null,
      replace: currentView === 'categories',
    });
  };

  // Handle Category click from 2-col grid
  const handleSelectCategory = (subcategoryId: string) => {
    navigateToView('products', { subcategoryId, product: null });
  };

  // Handle Product click
  const handleSelectProduct = (product: MenuItem) => {
    navigateToView('product-detail', {
      product,
      replace: currentView === 'product-detail',
    });
  };

  const handleStepBack = useCallback(
    (fallbackView: AsproView) => {
      if (typeof window !== 'undefined' && window.history.state?.cafe7View && window.history.state.cafe7View !== 'landing') {
        window.history.back();
      } else {
        setCurrentView(fallbackView);
        scrollTop();
      }
    },
    [scrollTop]
  );

  return (
    <div className="min-h-screen bg-[#FDFBF6] text-[#3D2A15] flex flex-col relative overflow-x-clip selection:bg-[#C47709] selection:text-white">
      {/* Main Responsive Shell (Full-width Phone + Centered Max-Width Desktop) */}
      <div className="relative z-10 w-full min-h-screen bg-[#FDFBF6] flex flex-col justify-between">
        {/* 1. Fixed Top Header (hidden on initial QR scan landing so only Menu choice appears) */}
        {currentView !== 'landing' && (
          <AsproHeader
            onToggleDrawer={() => setIsDrawerOpen(prev => !prev)}
            isDrawerOpen={isDrawerOpen}
            onOpenCart={() => navigateToView('cart')}
            onQuickSelectMenu={handleSelectMenu}
            activeCategoryType={activeCategoryType}
          />
        )}

        {/* 2. Slide-out Navigation Drawer */}
        <AsproDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onSelectMenu={() => navigateToView('landing', { product: null })}
          onOpenCart={() => navigateToView('cart')}
        />

        {/* 3. Main Views Content */}
        <div className={currentView === 'landing' ? 'flex-1' : 'pt-12 flex-1'}>
          {/* VIEW: LANDING PAGE (Clean QR scan opening with big Cafe 7 logo + Food, Beverages & Desserts) */}
          {currentView === 'landing' && (
            <div className="min-h-screen flex flex-col items-center justify-center p-5 bg-[#FDFBF6]">
              <div className="relative w-full max-w-[430px] sm:max-w-[480px] pt-14">
                {/* Floating Pill Header with Larger Cafe 7 Logo */}
                <div className="absolute top-0 inset-x-0 flex justify-center z-20">
                  <div className="bg-[#FCF7EC] border-2 border-[#C47709] text-black rounded-full px-8 py-3 shadow-xl font-black font-serif text-xl sm:text-2xl tracking-wider uppercase flex items-center gap-4 whitespace-nowrap">
                    <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0">
                      <Image
                        src="/images/cafe7-logo.webp"
                        alt="Cafe 7 Logo"
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>
                    <span>Cafe 7 Menu</span>
                  </div>
                </div>

                {/* Clean Card Body: Food, Beverages, Desserts */}
                <div className="bg-[#FDFBF6] rounded-3xl border border-[#E8D5B7] shadow-2xl pt-16 pb-8 px-6">
                  <div className="divide-y divide-[#E8D5B7] mt-1">
                    <button
                      type="button"
                      onClick={() => handleSelectMenu('savories')}
                      className="w-full py-5 px-5 flex items-center justify-between text-left hover:bg-[#F6EDE0] rounded-2xl transition cursor-pointer group"
                    >
                      <h4 className="text-xl sm:text-2xl font-bold font-serif text-[#91540A] group-hover:text-[#C47709] transition-colors">
                        Food
                      </h4>
                      <ChevronRight className="w-6 h-6 text-[#A58964] group-hover:text-[#C47709] group-hover:translate-x-0.5 transition-all" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectMenu('beverages')}
                      className="w-full py-5 px-5 flex items-center justify-between text-left hover:bg-[#F6EDE0] rounded-2xl transition cursor-pointer group"
                    >
                      <h4 className="text-xl sm:text-2xl font-bold font-serif text-[#91540A] group-hover:text-[#C47709] transition-colors">
                        Beverages
                      </h4>
                      <ChevronRight className="w-6 h-6 text-[#A58964] group-hover:text-[#C47709] group-hover:translate-x-0.5 transition-all" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectMenu('desserts')}
                      className="w-full py-5 px-5 flex items-center justify-between text-left hover:bg-[#F6EDE0] rounded-2xl transition cursor-pointer group"
                    >
                      <h4 className="text-xl sm:text-2xl font-bold font-serif text-[#91540A] group-hover:text-[#C47709] transition-colors">
                        Desserts
                      </h4>
                      <ChevronRight className="w-6 h-6 text-[#A58964] group-hover:text-[#C47709] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  </div>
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
              onBackToMenuSelect={() => handleStepBack('landing')}
            />
          )}

          {/* VIEW: PRODUCTS LISTING (Aspro 2-column item grid with price & + button) */}
          {currentView === 'products' && (
            <AsproProductGrid
              categoryTitle={currentSubcategoryTitle}
              products={currentSubcategoryProducts}
              onSelectProduct={handleSelectProduct}
              onBackToCategories={() => handleStepBack('categories')}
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
              onBackToGrid={() => handleStepBack('products')}
            />
          )}

          {/* VIEW: CART (Aspro grouped cards, comments, total block, checkout) */}
          {currentView === 'cart' && (
            <AsproCartView
              onBackToMenu={() => handleStepBack('categories')}
              onProceedToCheckout={() => navigateToView('checkout')}
            />
          )}

          {/* VIEW: CHECKOUT */}
          {currentView === 'checkout' && (
            <AsproCheckoutView
              onBackToCart={() => handleStepBack('cart')}
              onOrderPlaced={order => {
                setConfirmedOrder(order);
                navigateToView('order-confirmed');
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
