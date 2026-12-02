'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import {
  Utensils,
  Coffee,
  ShoppingBag,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  QrCode,
  LogOut,
  Upload,
  RefreshCw,
  Search,
  Eye,
  EyeOff,
  Flame,
  ShieldCheck,
  Check,
  X,
  AlertCircle,
  Download,
  Settings,
  ChevronRight,
  Clock,
  Phone,
  User,
  MapPin
} from 'lucide-react';
import { MenuItem, MenuCategoryType, Order, OrderStatus } from '@/types/cafe7';

type AdminTab = 'savories' | 'beverages' | 'orders' | 'qr' | 'settings';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('savories');
  const [products, setProducts] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [adminUser, setAdminUser] = useState<string>('cafe7');

  // Search & Filter within dashboard
  const [productSearch, setProductSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Product Modal State (Add / Edit)
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<MenuItem | null>(null);
  const [modalFormData, setModalFormData] = useState({
    name: '',
    category: 'savories' as MenuCategoryType,
    subCategory: 'Chicken Crunch Burgers',
    subCategoryId: 'chicken-crunch',
    price: 250,
    description: '',
    isVeg: false,
    image: '/images/hero_burger.webp',
    badge: '',
    isSpicy: false,
    isAvailable: true,
  });
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [storageMode, setStorageMode] = useState<string>('local-file');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // QR Code State
  const [qrTableNumber, setQrTableNumber] = useState('Table 1');
  const [siteUrl, setSiteUrl] = useState('https://cafe7.vercel.app');
  const qrRef = useRef<HTMLDivElement>(null);

  // Settings State
  const [newPassword, setNewPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // 1. Check Auth and Load Data
  const checkAuthAndLoad = async () => {
    try {
      const authRes = await fetch('/api/auth/me');
      const authData = await authRes.json();
      if (!authRes.ok || !authData.authenticated) {
        router.push('/admin/login');
        return;
      }
      setAdminUser(authData.user.username);

      // Load products & orders
      await Promise.all([loadProducts(), loadOrders()]);
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const notifyLiveMenu = (toastText?: string) => {
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('cafe7-menu-sync');
        ch.postMessage({ type: 'menu-updated', at: Date.now() });
        ch.close();
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('cafe7-menu-updated', String(Date.now()));
      }
    } catch {}
    if (toastText) {
      setSaveToast(toastText);
      setTimeout(() => setSaveToast(null), 4000);
    }
  };

  const loadProducts = async () => {
    try {
      const res = await fetch(`/api/menu?t=${Date.now()}`, { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data.success && data.products) {
        setProducts(data.products);
        if (data.storageMode) setStorageMode(data.storageMode);
      }
    } catch (err) {
      console.error('Failed to load products:', err);
    }
  };

  const loadOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (res.ok && data.success && data.orders) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error('Failed to load orders:', err);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setSiteUrl(window.location.origin);
    }
    checkAuthAndLoad();

    // Auto-refresh orders every 12 seconds
    const interval = setInterval(() => {
      loadOrders();
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([loadProducts(), loadOrders()]);
    setIsRefreshing(false);
  };

  // Logout
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  // Open Add Product Modal
  const handleOpenAddModal = (category: MenuCategoryType) => {
    setEditingProduct(null);
    setModalFormData({
      name: '',
      category,
      subCategory: category === 'beverages' ? 'Hot & Cold Coffee' : 'Chicken Crunch Burgers',
      subCategoryId: category === 'beverages' ? 'hot-coffee' : 'chicken-crunch',
      price: category === 'beverages' ? 149 : 249,
      description: '',
      isVeg: category === 'beverages',
      image: category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/hero_burger.webp',
      badge: '',
      isSpicy: false,
      isAvailable: true,
    });
    setModalError(null);
    setIsProductModalOpen(true);
  };

  // Open Edit Product Modal
  const handleOpenEditModal = (product: MenuItem) => {
    setEditingProduct(product);
    setModalFormData({
      name: product.name,
      category: product.category,
      subCategory: product.subCategory,
      subCategoryId: product.subCategoryId,
      price: product.price,
      description: product.description,
      isVeg: product.isVeg,
      image: product.image,
      badge: product.badge || '',
      isSpicy: Boolean(product.isSpicy),
      isAvailable: product.isAvailable,
    });
    setModalError(null);
    setIsProductModalOpen(true);
  };

  // Compress large images client-side (keeps payload well below Vercel 4.5MB limit & fast on mobile)
  const compressImageFile = (file: File): Promise<File | Blob> => {
    return new Promise(resolve => {
      const img = new window.Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          blob => {
            if (blob) resolve(blob);
            else resolve(file);
          },
          'image/webp',
          0.82
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(file);
      };
      img.src = url;
    });
  };

  // Handle Image Upload
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    setModalError(null);

    try {
      const compressed = await compressImageFile(file);
      const formData = new FormData();
      const uploadName = file.name.replace(/\.[^.]+$/, '') + '.webp';
      formData.append('file', compressed, uploadName);

      const res = await fetch('/api/menu/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success && data.url) {
        setModalFormData(prev => ({ ...prev, image: data.url }));
      } else {
        throw new Error(data.error || 'Upload failed');
      }
    } catch (err: any) {
      setModalError(err.message || 'Image upload failed');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Save Product (Create or Update via /api/menu so Vercel shares same store)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    if (!modalFormData.name.trim()) {
      setModalError('Product name is required');
      return;
    }

    try {
      if (editingProduct) {
        const res = await fetch('/api/menu', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingProduct.id, ...modalFormData }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || 'Failed to update product');
      } else {
        const res = await fetch('/api/menu', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(modalFormData),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || 'Failed to create product');
      }

      setIsProductModalOpen(false);
      await loadProducts();
      notifyLiveMenu('Saved! Menu updates are now live on the customer menu.');
    } catch (err: any) {
      setModalError(err.message || 'Failed to save product');
    }
  };

  // Toggle Product Availability
  const handleToggleAvailability = async (product: MenuItem) => {
    try {
      const res = await fetch('/api/menu', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: product.id, isAvailable: !product.isAvailable }),
      });
      if (res.ok) {
        setProducts(prev =>
          prev.map(p => (p.id === product.id ? { ...p, isAvailable: !p.isAvailable } : p))
        );
        notifyLiveMenu(`"${product.name}" marked ${!product.isAvailable ? 'available' : 'sold out'}.`);
      }
    } catch (err) {
      console.error('Toggle error:', err);
    }
  };

  // Delete Product
  const handleDeleteProduct = async (productId: string, productName: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${productName}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/menu?id=${encodeURIComponent(productId)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setProducts(prev => prev.filter(p => p.id !== productId));
        notifyLiveMenu(`"${productName}" removed from menu.`);
      }
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  // Update Order Status
  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setOrders(prev =>
          prev.map(o => (o.id === orderId ? { ...o, status } : o))
        );
      }
    } catch (err) {
      console.error('Update order status error:', err);
    }
  };

  // Change Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(false);

    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPasswordSuccess(true);
        setNewPassword('');
      } else {
        throw new Error(data.error || 'Failed to update password');
      }
    } catch (err: any) {
      setPasswordError(err.message || 'Failed to update password');
    }
  };

  // Download QR Code
  const downloadQRCode = () => {
    const svg = document.getElementById('table-qr-svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new window.Image();
    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `Cafe7-QR-${qrTableNumber.replace(/\s+/g, '-')}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  // Filtered Products for savories/beverage tabs
  const displayedProducts = products.filter(p => {
    if (activeTab === 'savories' && p.category === 'beverages') return false;
    if (activeTab === 'beverages' && p.category !== 'beverages') return false;
    if (productSearch.trim()) {
      const q = productSearch.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.subCategory || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Filtered Orders
  const displayedOrders = orders.filter(o => {
    if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) {
      return false;
    }
    return true;
  });

  const pendingCount = orders.filter(o => o.status === 'pending').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#2F2622] flex flex-col items-center justify-center p-6 text-white text-center">
        <div className="w-12 h-12 rounded-full border-4 border-[#A97A55]/30 border-t-[#A97A55] animate-spin mb-4" />
        <h3 className="text-lg font-bold font-serif">Loading Cafe 7 Management Portal...</h3>
      </div>
    );
  }

  const generatedQRUrl = `${siteUrl}?table=${encodeURIComponent(qrTableNumber)}`;

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#3B312C] flex flex-col">
      {/* Top Admin Navbar */}
      <nav className="sticky top-0 z-30 bg-[#2F2622] text-white py-3 px-4 sm:px-6 shadow-md border-b border-[#A97A55]/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="relative w-24 sm:w-28 h-9 block">
              <Image
                src="/images/cafe7-logo.webp"
                alt="Cafe 7"
                fill
                className="object-contain"
                onError={(e: any) => {
                  e.target.style.display = 'none';
                }}
              />
            </Link>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#A97A55]/20 text-[#D2B08A] text-[11px] font-bold uppercase tracking-wider border border-[#A97A55]/30">
              Admin Suite
            </span>
          </div>

          {/* Quick Actions & User Info */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="text-stone-300 hover:text-white p-2 rounded-full hover:bg-white/10 transition"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1 text-xs text-[#D2B08A] hover:text-white px-3 py-1.5 rounded-full bg-white/5 border border-white/10 transition"
            >
              <span>View Customer Menu</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-2 pl-2 border-l border-white/20">
              <span className="text-xs text-stone-300 hidden md:inline">
                Admin: <strong className="text-white">{adminUser}</strong>
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-semibold transition cursor-pointer"
                title="Log out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Tabs Navigation */}
      <div className="bg-[#261E1A] text-stone-300 border-b border-[#A97A55]/20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-2">
          <button
            onClick={() => {
              setActiveTab('savories');
              setProductSearch('');
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'savories'
                ? 'bg-[#A97A55] text-white shadow-sm'
                : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Savories Management</span>
            <span className="text-[11px] bg-black/30 px-1.5 py-0.2 rounded-full">
              {products.filter(p => p.category !== 'beverages').length}
            </span>
          </button>

          <button
            onClick={() => {
              setActiveTab('beverages');
              setProductSearch('');
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'beverages'
                ? 'bg-[#A97A55] text-white shadow-sm'
                : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <Coffee className="w-4 h-4" />
            <span>Beverages Management</span>
            <span className="text-[11px] bg-black/30 px-1.5 py-0.2 rounded-full">
              {products.filter(p => p.category === 'beverages').length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#A97A55] text-white shadow-sm'
                : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Management</span>
            {pendingCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold animate-pulse">
                {pendingCount} Pending
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('qr')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'qr'
                ? 'bg-[#A97A55] text-white shadow-sm'
                : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>QR Code System</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#A97A55] text-white shadow-sm'
                : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Main Container Content */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full flex-1 space-y-4">
        {saveToast && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-[#009767] shrink-0" />
            <span>{saveToast}</span>
          </div>
        )}

        {storageMode === 'vercel-ephemeral' && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2 shadow-xs">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Cloud Database Not Connected Yet:</strong> Edits sync within active serverless instances, but to permanently save photos and product changes across all customer devices on Vercel, connect Supabase environment variables (<code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>, <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code>).
            </span>
          </div>
        )}
        {/* ========================================================= */}
        {/* TAB 1 & 2: SAVORIES & BEVERAGES MANAGEMENT                */}
        {/* ========================================================= */}
        {(activeTab === 'savories' || activeTab === 'beverages') && (
          <div className="space-y-6">
            {/* Action Bar */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8D8C6] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A97A55]" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  placeholder={`Search ${activeTab === 'savories' ? 'burgers, wraps, wings, fries...' : 'beverages, coffees...'}`}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-xs text-stone-500 font-medium">
                  Showing {displayedProducts.length} items
                </span>
                <button
                  onClick={() => handleOpenAddModal(activeTab)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#A97A55] hover:bg-[#8E643F] text-white text-xs font-bold shadow-sm transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add {activeTab === 'savories' ? 'Savory Item' : 'Beverage'}</span>
                </button>
              </div>
            </div>

            {/* Products Table / Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {displayedProducts.map(product => (
                <div
                  key={product.id}
                  className={`bg-white rounded-2xl border p-4 sm:p-5 shadow-xs transition flex flex-col justify-between ${
                    product.isAvailable ? 'border-[#E8D8C6]' : 'border-stone-300 bg-stone-50 opacity-75'
                  }`}
                >
                  <div>
                    {/* Image & Badges */}
                    <div className="relative w-full h-40 rounded-xl overflow-hidden bg-[#F4EEE7] mb-3">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        onError={(e: any) => {
                          e.target.src = product.category === 'beverages' ? '/images/items/spanish-latte.webp' : '/images/hero_burger.webp';
                        }}
                      />
                      {/* Veg / Non-Veg badge */}
                      <div className="absolute top-2.5 left-2.5 bg-white/95 p-1 rounded-md shadow-xs border border-stone-200">
                        {product.isVeg ? (
                          <div className="w-3.5 h-3.5 rounded-xs border-2 border-[#009767] flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#009767]" />
                          </div>
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-xs border-2 border-[#E70044] flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#E70044]" />
                          </div>
                        )}
                      </div>

                      <div className="absolute top-2.5 right-2.5 flex flex-col items-end gap-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            product.isAvailable
                              ? 'bg-emerald-600 text-white'
                              : 'bg-stone-600 text-white'
                          }`}
                        >
                          {product.isAvailable ? 'In Stock' : 'Out of Stock'}
                        </span>
                        {product.badge && (
                          <span className="px-2 py-0.5 rounded-full bg-[#A97A55] text-white text-[10px] font-bold">
                            {product.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Titles & Description */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#A97A55]">
                          {product.subCategory}
                        </span>
                        <h4 className="text-base font-bold text-[#2F2622] leading-snug line-clamp-1">
                          {product.name}
                        </h4>
                      </div>
                      <span className="text-base font-bold font-serif text-[#A97A55] whitespace-nowrap">
                        ₹{product.price}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs text-[#3B312C]/75 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="mt-4 pt-3 border-t border-[#E8D8C6]/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleToggleAvailability(product)}
                      className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition cursor-pointer flex items-center gap-1 ${
                        product.isAvailable
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          : 'border-stone-300 bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                      title="Toggle availability"
                    >
                      {product.isAvailable ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Active</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditModal(product)}
                        className="p-1.5 rounded-lg border border-[#E8D8C6] hover:bg-[#F4EEE7] text-[#2F2622] transition cursor-pointer"
                        title="Edit product"
                      >
                        <Edit2 className="w-4 h-4 text-[#A97A55]" />
                      </button>

                      <button
                        onClick={() => handleDeleteProduct(product.id, product.name)}
                        className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600 transition cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: ORDER MANAGEMENT                                   */}
        {/* ========================================================= */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {/* Filter pills */}
            <div className="bg-white p-4 rounded-2xl border border-[#E8D8C6] shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {['all', 'pending', 'accepted', 'preparing', 'ready', 'completed', 'cancelled'].map(status => (
                  <button
                    key={status}
                    onClick={() => setOrderStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      orderStatusFilter === status
                        ? 'bg-[#2F2622] text-white shadow-2xs'
                        : 'bg-[#F4EEE7] text-[#3B312C]/75 hover:bg-stone-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <span className="text-xs text-stone-500 font-medium">
                {displayedOrders.length} {displayedOrders.length === 1 ? 'Order' : 'Orders'} Recorded
              </span>
            </div>

            {/* Orders Feed */}
            {displayedOrders.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E8D8C6] p-12 text-center max-w-md mx-auto">
                <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                <h4 className="text-base font-bold font-serif text-[#2F2622]">No Orders Found</h4>
                <p className="text-xs text-stone-500 mt-1">
                  Orders placed by customers will stream here in real-time.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {displayedOrders.map(order => {
                  const isPending = order.status === 'pending';

                  return (
                    <div
                      key={order.id}
                      className={`bg-white rounded-2xl border p-5 shadow-xs transition flex flex-col justify-between ${
                        isPending
                          ? 'border-amber-400 ring-2 ring-amber-400/20 bg-amber-50/20'
                          : 'border-[#E8D8C6]'
                      }`}
                    >
                      <div>
                        {/* Order Header */}
                        <div className="flex items-start justify-between gap-3 border-b border-[#E8D8C6]/80 pb-3">
                          <div>
                            <span className="text-lg font-bold font-serif text-[#A97A55]">
                              #{order.orderNumber}
                            </span>
                            <div className="flex items-center gap-2 text-xs text-stone-600 mt-0.5">
                              <span className="font-semibold text-[#2F2622]">{order.customerName}</span>
                              <span>•</span>
                              <span>{order.customerPhone}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                order.status === 'pending'
                                  ? 'bg-amber-100 text-amber-800'
                                  : order.status === 'accepted'
                                  ? 'bg-blue-100 text-blue-800'
                                  : order.status === 'preparing'
                                  ? 'bg-purple-100 text-purple-800'
                                  : order.status === 'ready'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : order.status === 'completed'
                                  ? 'bg-stone-100 text-stone-700'
                                  : 'bg-rose-100 text-rose-700'
                              }`}
                            >
                              {order.status}
                            </span>
                            <span className="block text-[11px] text-stone-400 mt-1">
                              {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>

                        {/* Dining & Location Details */}
                        <div className="py-2.5 flex items-center justify-between text-xs text-[#3B312C]/80 border-b border-[#E8D8C6]/60">
                          <span className="flex items-center gap-1.5 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-[#A97A55]" />
                            <span>
                              {order.orderType === 'dine-in' ? `Dine-in • ${order.tableNumber || 'Table 1'}` : 'Takeaway'}
                            </span>
                          </span>
                          <span className="font-bold text-[#2F2622]">
                            Total: ₹{Number(order.totalAmount).toFixed(2)}
                          </span>
                        </div>

                        {/* Items List */}
                        <div className="py-3 space-y-2">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="text-xs">
                              <div className="flex justify-between font-medium text-[#2F2622]">
                                <span>
                                  <strong className="text-[#A97A55] mr-1">{it.quantity}x</strong>
                                  {it.name}
                                </span>
                                <span className="font-serif">₹{Number(it.itemTotal).toFixed(2)}</span>
                              </div>
                              {it.selectedOptions && it.selectedOptions.length > 0 && (
                                <div className="text-[11px] text-stone-500 pl-4">
                                  {it.selectedOptions.map(o => o.optionName).join(', ')}
                                </div>
                              )}
                              {it.specialInstructions && (
                                <div className="text-[10px] text-stone-400 italic pl-4">
                                  "{it.specialInstructions}"
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {order.specialInstructions && (
                          <div className="mt-2 p-2 bg-[#F4EEE7] rounded-lg text-[11px] text-stone-700">
                            <strong>Order Note:</strong> {order.specialInstructions}
                          </div>
                        )}
                      </div>

                      {/* Status Action Buttons */}
                      <div className="mt-4 pt-3 border-t border-[#E8D8C6] flex flex-wrap gap-1.5">
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'accepted')}
                          className="px-2.5 py-1 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'preparing')}
                          className="px-2.5 py-1 rounded-md bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-semibold transition"
                        >
                          Preparing
                        </button>
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'ready')}
                          className="px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold transition"
                        >
                          Ready
                        </button>
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'completed')}
                          className="px-2.5 py-1 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition"
                        >
                          Complete
                        </button>
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                          className="px-2.5 py-1 rounded-md bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition ml-auto"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: QR CODE SYSTEM (TABLE SPECIFIC QR GENERATION)      */}
        {/* ========================================================= */}
        {activeTab === 'qr' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-white rounded-3xl border border-[#E8D8C6] p-6 sm:p-8 shadow-xs text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE7] border border-[#E8D8C6] text-[#A97A55] text-xs font-semibold uppercase tracking-wider mb-2">
                <QrCode className="w-3.5 h-3.5" />
                <span>Table-Specific QR Generator</span>
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#2F2622]">
                Cafe 7 Digital Menu QR Codes
              </h3>
              <p className="text-xs sm:text-sm text-[#3B312C]/75 mt-1 max-w-md mx-auto">
                Generate downloadable, printable QR codes for tables. When scanned by guests, the table number is automatically identified during ordering.
              </p>

              {/* Table Number Selector */}
              <div className="mt-6 max-w-sm mx-auto text-left">
                <label className="block text-xs font-bold text-[#2F2622] mb-1.5 uppercase tracking-wider">
                  Select or Enter Table Number
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={qrTableNumber}
                    onChange={e => setQrTableNumber(e.target.value)}
                    placeholder="e.g. Table 4"
                    className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622] font-semibold"
                  />
                  <select
                    onChange={e => setQrTableNumber(e.target.value)}
                    className="px-3 py-2 text-xs rounded-xl border border-[#E8D8C6] bg-[#F4EEE7] text-[#2F2622] font-semibold cursor-pointer"
                  >
                    <option value="Table 1">Table 1</option>
                    <option value="Table 2">Table 2</option>
                    <option value="Table 3">Table 3</option>
                    <option value="Table 4">Table 4</option>
                    <option value="Table 5">Table 5</option>
                    <option value="Table 6">Table 6</option>
                    <option value="Table 7">Table 7 (VIP)</option>
                    <option value="Booth 1">Booth 1</option>
                    <option value="Takeaway Counter">Takeaway Counter</option>
                  </select>
                </div>
              </div>

              {/* Printable Standee Preview Card */}
              <div className="mt-8 p-6 bg-[#FAF8F4] border-2 border-dashed border-[#A97A55]/40 rounded-3xl max-w-sm mx-auto shadow-md">
                <div className="relative w-28 h-10 mx-auto mb-2">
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
                <h4 className="text-base font-bold font-serif text-[#2F2622]">DIGITAL ORDERING</h4>
                <p className="text-[11px] text-[#A97A55] font-semibold tracking-wider uppercase mt-0.5">
                  Scan to View Menu & Order
                </p>

                {/* QR SVG */}
                <div ref={qrRef} className="my-5 p-4 bg-white rounded-2xl shadow-sm inline-block border border-stone-200">
                  <QRCodeSVG
                    id="table-qr-svg"
                    value={generatedQRUrl}
                    size={180}
                    level="H"
                    includeMargin={true}
                  />
                </div>

                <div className="bg-[#2F2622] text-[#D2B08A] py-1.5 px-4 rounded-full text-xs font-bold inline-block shadow-xs">
                  {qrTableNumber}
                </div>
                <p className="text-[10px] text-stone-500 mt-2 truncate max-w-xs mx-auto">
                  {generatedQRUrl}
                </p>
              </div>

              {/* Download Action */}
              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={downloadQRCode}
                  className="px-6 py-2.5 rounded-full bg-[#A97A55] hover:bg-[#8E643F] text-white text-xs font-bold shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Standee Image (PNG)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: ADMIN SETTINGS (PASSWORD & SUPABASE STATUS)        */}
        {/* ========================================================= */}
        {activeTab === 'settings' && (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="bg-white rounded-3xl border border-[#E8D8C6] p-6 sm:p-8 shadow-xs">
              <h3 className="text-lg font-bold font-serif text-[#2F2622] mb-1">
                Admin Security Settings
              </h3>
              <p className="text-xs text-[#3B312C]/70 mb-5">
                Update the master administrator password for username <strong className="text-[#2F2622]">{adminUser}</strong>.
              </p>

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#2F2622] mb-1.5 uppercase tracking-wider">
                    New Admin Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="Enter new strong password"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-sm text-[#2F2622]"
                  />
                </div>

                {passwordSuccess && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Admin password has been securely updated and hashed.</span>
                  </div>
                )}

                {passwordError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>{passwordError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#2F2622] hover:bg-[#A97A55] text-white text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  Save New Password
                </button>
              </form>
            </div>

            <div className="bg-white rounded-3xl border border-[#E8D8C6] p-6 shadow-xs text-xs text-[#3B312C]/80 space-y-2">
              <h4 className="font-bold text-[#2F2622] text-sm">Supabase Database Integration</h4>
              <p>
                The backend automatically supports your configured Supabase database and storage buckets. If Supabase keys are provided in <code className="bg-stone-100 px-1 py-0.5 rounded">.env.local</code>, real-time cloud tables are utilized.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* ADD / EDIT PRODUCT MODAL DIALOG                           */}
      {/* ========================================================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl border border-[#E8D8C6] shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 border-b border-[#E8D8C6] flex items-center justify-between bg-[#FAF8F4]">
              <h3 className="text-base font-bold font-serif text-[#2F2622]">
                {editingProduct ? 'Edit Menu Product' : `Add New ${modalFormData.category === 'beverages' ? 'Beverage' : 'Savory Item'}`}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 flex items-center justify-center text-[#2F2622] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2F2622] mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={modalFormData.name}
                  onChange={e => setModalFormData({ ...modalFormData, name: e.target.value })}
                  placeholder="e.g. Signature Double Stack Crunch"
                  required
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2F2622] mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    value={modalFormData.price}
                    onChange={e => setModalFormData({ ...modalFormData, price: Number(e.target.value) })}
                    min={0}
                    required
                    className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622] font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2F2622] mb-1">
                    Subcategory
                  </label>
                  <input
                    type="text"
                    value={modalFormData.subCategory}
                    onChange={e => setModalFormData({ ...modalFormData, subCategory: e.target.value })}
                    placeholder="e.g. Chicken Crunch"
                    className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F2622] mb-1">
                  Description
                </label>
                <textarea
                  value={modalFormData.description}
                  onChange={e => setModalFormData({ ...modalFormData, description: e.target.value })}
                  rows={2}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#E8D8C6] focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622] resize-none"
                />
              </div>

              {/* Image Upload / URL */}
              <div>
                <label className="block text-xs font-bold text-[#2F2622] mb-1">
                  Product Image
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={modalFormData.image}
                    onChange={e => setModalFormData({ ...modalFormData, image: e.target.value })}
                    placeholder="/images/hero_burger.webp or https://..."
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#E8D8C6] text-[#2F2622]"
                  />
                  <label className="px-3 py-2 rounded-xl bg-[#F4EEE7] hover:bg-[#E8D8C6] border border-[#E8D8C6] text-xs font-semibold text-[#2F2622] cursor-pointer flex items-center gap-1">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                {isUploadingImage && (
                  <p className="text-[11px] text-[#A97A55] mt-1">Compressing & uploading image...</p>
                )}
                {modalFormData.image && (
                  <div className="mt-2 flex items-center gap-3 p-2 rounded-xl bg-[#FAF8F4] border border-[#E8D8C6]">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-white border border-stone-200 shrink-0">
                      <img
                        src={modalFormData.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[11px] text-stone-500">Live image preview ready — click Save Changes to publish to customer view.</span>
                  </div>
                )}
              </div>

              {/* Toggles: Veg/Non-Veg, Spicy, In Stock */}
              <div className="pt-2 border-t border-[#E8D8C6] grid grid-cols-3 gap-2">
                <label className="flex items-center gap-2 text-xs text-[#2F2622] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modalFormData.isVeg}
                    onChange={e => setModalFormData({ ...modalFormData, isVeg: e.target.checked })}
                    className="rounded text-[#009767] focus:ring-[#009767]"
                  />
                  <span>Vegetarian</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-[#2F2622] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modalFormData.isSpicy}
                    onChange={e => setModalFormData({ ...modalFormData, isSpicy: e.target.checked })}
                    className="rounded text-rose-600 focus:ring-rose-600"
                  />
                  <span>Spicy</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-[#2F2622] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modalFormData.isAvailable}
                    onChange={e => setModalFormData({ ...modalFormData, isAvailable: e.target.checked })}
                    className="rounded text-[#A97A55] focus:ring-[#A97A55]"
                  />
                  <span>In Stock</span>
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F2622] mb-1">
                  Promotional Badge (optional)
                </label>
                <input
                  type="text"
                  value={modalFormData.badge}
                  onChange={e => setModalFormData({ ...modalFormData, badge: e.target.value })}
                  placeholder="e.g. Popular, Chef's Special, Bestseller"
                  className="w-full px-3.5 py-1.5 text-xs rounded-xl border border-[#E8D8C6] text-[#2F2622]"
                />
              </div>

              {modalError && (
                <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs">
                  {modalError}
                </div>
              )}

              <div className="pt-3 border-t border-[#E8D8C6] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#A97A55] hover:bg-[#8E643F] text-white text-xs font-bold transition shadow-xs"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
