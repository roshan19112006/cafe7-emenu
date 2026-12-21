'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, CartItem, SelectedCustomization } from '@/types/cafe7';

interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: MenuItem,
    quantity: number,
    selectedOptions: SelectedCustomization[],
    specialInstructions?: string
  ) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
  totalItemCount: number;
  baseSubtotal: number;
  isTakeaway: boolean;
  setIsTakeaway: (takeaway: boolean) => void;
  takeawayFeePerItem: number;
  takeawayCharge: number;
  subtotal: number;
  taxAmount: number; // 5% GST
  totalAmount: number;
  tableNumber: string;
  setTableNumber: (table: string) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'cafe7_active_cart';
const TABLE_STORAGE_KEY = 'cafe7_table_number';
const TAKEAWAY_STORAGE_KEY = 'cafe7_is_takeaway';
const TAKEAWAY_FEE_PER_ITEM = 10;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumberState] = useState<string>('');
  const [isTakeaway, setIsTakeawayState] = useState<boolean>(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Initialize from localStorage and check query params for ?table=
  useEffect(() => {
    try {
      // 1. Check URL table param
      const urlParams = new URLSearchParams(window.location.search);
      const urlTable = urlParams.get('table');
      if (urlTable) {
        const decoded = decodeURIComponent(urlTable).trim();
        setTableNumberState(decoded);
        localStorage.setItem(TABLE_STORAGE_KEY, decoded);
      } else {
        const storedTable = localStorage.getItem(TABLE_STORAGE_KEY);
        if (storedTable) {
          setTableNumberState(storedTable);
        }
      }

      // 2. Load stored cart & takeaway preference
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        setItems(JSON.parse(storedCart));
      }
      const storedTakeaway = localStorage.getItem(TAKEAWAY_STORAGE_KEY);
      if (storedTakeaway === 'true') {
        setIsTakeawayState(true);
      }
    } catch (e) {
      console.warn('Error reading cart from localStorage:', e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage when items change
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      } catch (e) {
        console.warn('Error saving cart to localStorage:', e);
      }
    }
  }, [items, isInitialized]);

  const setTableNumber = (table: string) => {
    setTableNumberState(table);
    try {
      localStorage.setItem(TABLE_STORAGE_KEY, table);
    } catch {}
  };

  const setIsTakeaway = (takeaway: boolean) => {
    setIsTakeawayState(takeaway);
    try {
      localStorage.setItem(TAKEAWAY_STORAGE_KEY, String(takeaway));
    } catch {}
  };

  const addToCart = (
    product: MenuItem,
    quantity: number,
    selectedOptions: SelectedCustomization[],
    specialInstructions?: string
  ) => {
    // Generate deterministic cartItemId based on productId and selected options
    const optionIds = selectedOptions.map(o => o.optionId).sort().join('|');
    const instructionHash = (specialInstructions || '').trim().toLowerCase();
    const cartItemId = `${product.id}__${optionIds}__${instructionHash}`;

    // Options price
    const optionsTotal = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
    const unitPrice = product.price + optionsTotal;

    setItems(prevItems => {
      const existingIndex = prevItems.findIndex(i => i.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          totalPrice: newQty * unitPrice,
        };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            cartItemId,
            product,
            quantity,
            selectedOptions,
            specialInstructions: specialInstructions?.trim() || undefined,
            unitPrice,
            totalPrice: quantity * unitPrice,
          },
        ];
      }
    });
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setItems(prevItems => {
      return prevItems
        .map(item => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              totalPrice: newQty * item.unitPrice,
            };
          }
          return item;
        })
        .filter((i): i is CartItem => i !== null);
    });
  };

  const removeItem = (cartItemId: string) => {
    setItems(prevItems => prevItems.filter(i => i.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setItems([]);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {}
  };

  // Calculations (Takeaway adds ₹10 per item; 5% GST applies ONLY to product items, not the ₹10 takeaway fee)
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const baseSubtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const takeawayCharge = isTakeaway ? totalItemCount * TAKEAWAY_FEE_PER_ITEM : 0;
  const subtotal = baseSubtotal + takeawayCharge;
  const taxAmount = Math.round(baseSubtotal * 0.05 * 100) / 100;
  const totalAmount = Math.round((subtotal + taxAmount) * 100) / 100;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        totalItemCount,
        baseSubtotal,
        isTakeaway,
        setIsTakeaway,
        takeawayFeePerItem: TAKEAWAY_FEE_PER_ITEM,
        takeawayCharge,
        subtotal,
        taxAmount,
        totalAmount,
        tableNumber,
        setTableNumber,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
