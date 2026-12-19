import fs from 'fs';
import path from 'path';
import os from 'os';
import { MenuItem, MenuCategoryType, Order, OrderStatus } from '@/types/cafe7';
import { SEED_PRODUCTS } from '@/lib/seedData';
import { supabase, supabaseAdmin, isSupabaseConfigured, hasSupabaseServiceRole } from '@/lib/supabase';
import { hashPassword, comparePassword } from '@/lib/auth';

interface LocalStore {
  admin: {
    username: string;
    passwordHash: string;
  };
  products: MenuItem[];
  orders: Order[];
}

// In Vercel serverless environments, root filesystem is read-only. We write to os.tmpdir() or /tmp.
const isVercel = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DATA_DIR = isVercel
  ? path.join(os.tmpdir(), 'cafe7_data')
  : path.join(process.cwd(), 'data');

const STORE_PATH = path.join(DATA_DIR, 'cafe7_store.json');

// In-memory cache for fast response and warm lambdas (tracks file mtime to never serve stale reads)
let memoryStore: LocalStore | null = null;
let lastStoreMtimeMs = 0;

// Initial state generator
function createInitialStore(): LocalStore {
  const defaultHash = '$2b$10$8QnR2B.cC1v/htddU7KfuOa6SW/MxRXmd.81TUYIXOjxARhZFknTu'; // hash of Cafe7$6688
  return {
    admin: {
      username: process.env.ADMIN_USERNAME || 'cafe7',
      passwordHash: defaultHash,
    },
    products: SEED_PRODUCTS,
    orders: [
      {
        id: 'ord-seed-01',
        orderNumber: 'C7-1001',
        customerName: 'Anand Kumar',
        customerPhone: '+91 98401 23456',
        orderType: 'dine-in',
        tableNumber: 'Table 4',
        specialInstructions: 'Please make the burger extra crispy',
        items: [
          {
            productId: 'prod-savories-1',
            name: 'Classic Big Crunch Burger',
            category: 'savories',
            price: 259,
            quantity: 2,
            selectedOptions: [
              { groupId: 'grp-burger-addons', groupName: 'Add-Ons', optionId: 'opt-cheese', optionName: 'Extra Melted Cheddar Slice', price: 30 }
            ],
            itemTotal: 578,
          },
          {
            productId: 'prod-bev-9',
            name: 'Spanish Velvet Iced Latte',
            category: 'beverages',
            price: 219,
            quantity: 1,
            selectedOptions: [],
            itemTotal: 219,
          }
        ],
        subtotal: 797,
        taxAmount: 39.85,
        totalAmount: 836.85,
        status: 'preparing',
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      }
    ],
  };
}

// Ensure data folder and file exist with initial seed
function getStore(): LocalStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(STORE_PATH)) {
      if (memoryStore) return memoryStore;
      const initialStore = createInitialStore();
      fs.writeFileSync(STORE_PATH, JSON.stringify(initialStore, null, 2), 'utf-8');
      lastStoreMtimeMs = fs.statSync(STORE_PATH).mtimeMs;
      memoryStore = initialStore;
      return initialStore;
    }

    const stat = fs.statSync(STORE_PATH);
    if (memoryStore && stat.mtimeMs === lastStoreMtimeMs) {
      return memoryStore;
    }

    const content = fs.readFileSync(STORE_PATH, 'utf-8');
    memoryStore = JSON.parse(content) as LocalStore;
    lastStoreMtimeMs = stat.mtimeMs;
    return memoryStore;
  } catch (err) {
    console.warn('Filesystem read note (using in-memory store):', err);
    if (!memoryStore) memoryStore = createInitialStore();
    return memoryStore;
  }
}

function saveStore(store: LocalStore): void {
  memoryStore = store;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
    lastStoreMtimeMs = fs.statSync(STORE_PATH).mtimeMs;
  } catch (err) {
    console.warn('Filesystem save note (in-memory cached):', err);
  }
}

// ==========================================
// ADMIN AUTH METHODS
// ==========================================
export async function verifyAdminCredentials(usernameInput: string, passwordInput: string): Promise<boolean> {
  const normalizedUser = usernameInput.trim().toLowerCase();
  const envUser = (process.env.ADMIN_USERNAME || 'cafe7').toLowerCase();
  const envPass = process.env.ADMIN_PASSWORD || 'Cafe7$6688';

  // Fast check with env variables if matched directly
  if (normalizedUser === envUser && passwordInput === envPass) {
    return true;
  }

  // Check Supabase if active
  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('admin_users')
        .select('*')
        .eq('username', normalizedUser)
        .single();
      if (!error && data && data.password_hash) {
        const matches = await comparePassword(passwordInput, data.password_hash);
        if (matches) return true;
      }
    } catch {
      // Fallback to store
    }
  }

  // Check local store
  const store = getStore();
  if (store.admin.username.toLowerCase() === normalizedUser) {
    const matches = await comparePassword(passwordInput, store.admin.passwordHash);
    if (matches) return true;
  }

  return false;
}

export async function updateAdminPassword(username: string, newPassword: string): Promise<boolean> {
  const hash = await hashPassword(newPassword);

  // Update Supabase if configured
  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      await supabaseAdmin
        .from('admin_users')
        .update({ password_hash: hash, updated_at: new Date().toISOString() })
        .eq('username', username);
    } catch (err) {
      console.warn('Supabase password update error:', err);
    }
  }

  // Update local store
  const store = getStore();
  store.admin.passwordHash = hash;
  saveStore(store);
  return true;
}

// ==========================================
// PRODUCT METHODS
// ==========================================
const SUBCATEGORY_LABEL_MAP: Record<string, string> = {
  'chicken-crunch': 'Chicken Crunch Burgers',
  'grilled-chicken': 'Gourmet Grilled Burgers',
  'veg-burgers': 'Veg Delight Burgers',
  'wraps': 'Wraps & Shawarma',
  'appetizers': 'Appetizers & Starters',
  'chicken-wings': 'Crispy Wings',
  'chicken-tenders': 'Chicken Tenders',
  'fries': 'Fries & Loaded Fries',
  'combos': 'Chef Combos & Meals',
  'hot-coffee': 'Hot & Cold Coffee',
  'milkshakes': 'Signature Milkshakes',
  'mojitos': 'Sparkling Mojitos',
  'fresh-juices': 'Fresh Juices & Coolers',
  'iced-tea': 'Artisan Iced Tea',
  'soft-drinks': 'Chilled Soft Drinks',
  'ice-cream-delights': 'Ice Cream Delights',
  'brownie-sundaes': 'Brownie Sundaes',
  'cheesecake-bites': 'Cheesecake Bites',
};

let lastSupabaseReadError: string | null = null;
export function getLastSupabaseReadError(): string | null {
  return lastSupabaseReadError;
}

export async function getProducts(category?: MenuCategoryType): Promise<MenuItem[]> {
  // If Supabase configured, attempt to fetch from Supabase
  if (isSupabaseConfigured && supabase) {
    try {
      const client = supabaseAdmin || supabase;
      const runQuery = async (c: typeof supabase) => {
        let q = c!.from('products').select('*').order('id', { ascending: true });
        if (category) {
          q = q.eq('category_id', category);
        }
        return q;
      };
      let { data, error } = await runQuery(client);
      if (error && supabase && client !== supabase) {
        console.warn('Supabase admin query failed, retrying with public client:', error.message);
        const retry = await runQuery(supabase);
        data = retry.data;
        error = retry.error;
      }
      if (error) {
        lastSupabaseReadError = error.message;
        console.error('Supabase getProducts error:', error.message);
      } else {
        lastSupabaseReadError = null;
      }
      if (!error && data) {
        // Auto-seed Supabase on first run if empty
        if (data.length === 0 && !category && supabaseAdmin) {
          try {
            const rowsToSeed = SEED_PRODUCTS.map(p => ({
              id: p.id,
              category_id: p.category,
              subcategory_id: p.subCategoryId,
              name: p.name,
              description: p.description,
              price: p.price,
              is_veg: p.isVeg,
              image_url: p.image,
              badge: p.badge || null,
              is_spicy: Boolean(p.isSpicy),
              is_available: p.isAvailable,
              customization_groups: p.customizationGroups || [],
            }));
            await supabaseAdmin.from('products').upsert(rowsToSeed, { onConflict: 'id' });
            return SEED_PRODUCTS;
          } catch (seedErr) {
            console.warn('Supabase auto-seed skipped:', seedErr);
          }
        }
        if (data.length > 0) {
          return data.map((row: any) => ({
            id: row.id,
            name: row.name,
            category: row.category_id as MenuCategoryType,
            subCategory: SUBCATEGORY_LABEL_MAP[row.subcategory_id] || row.subcategory_id || 'Specials',
            subCategoryId: row.subcategory_id || 'specials',
            price: Number(row.price),
            description: row.description || '',
            isVeg: Boolean(row.is_veg),
            image: row.image_url || '/images/hero_burger.webp',
            badge: row.badge || undefined,
            isSpicy: Boolean(row.is_spicy),
            isAvailable: Boolean(row.is_available),
            customizationGroups: row.customization_groups || [],
            createdAt: row.created_at,
            updatedAt: row.updated_at,
          }));
        }
      }
    } catch (err: any) {
      lastSupabaseReadError = err?.message || String(err);
      console.warn('Supabase getProducts fallback to local store:', err);
    }
  }

  const store = getStore();
  if (category) {
    return store.products.filter(p => p.category === category);
  }
  return store.products;
}

export async function getProductById(id: string): Promise<MenuItem | null> {
  const products = await getProducts();
  return products.find(p => p.id === id) || null;
}

export async function createProduct(productData: Partial<MenuItem>): Promise<MenuItem> {
  const newProduct: MenuItem = {
    id: `prod-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: productData.name || 'New Item',
    category: productData.category || 'savories',
    subCategory: productData.subCategory || 'Specials',
    subCategoryId: productData.subCategoryId || 'specials',
    price: Number(productData.price) || 0,
    description: productData.description || '',
    isVeg: Boolean(productData.isVeg),
    image: productData.image || '/images/hero_burger.webp',
    badge: productData.badge,
    isSpicy: Boolean(productData.isSpicy),
    isAvailable: productData.isAvailable !== undefined ? productData.isAvailable : true,
    customizationGroups: productData.customizationGroups || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured) {
    if (!hasSupabaseServiceRole || !supabaseAdmin) {
      throw new Error('Supabase write blocked: SUPABASE_SERVICE_ROLE_KEY environment variable is missing.');
    }
    const { error } = await supabaseAdmin.from('products').insert({
      id: newProduct.id,
      category_id: newProduct.category,
      subcategory_id: newProduct.subCategoryId,
      name: newProduct.name,
      description: newProduct.description,
      price: newProduct.price,
      is_veg: newProduct.isVeg,
      image_url: newProduct.image,
      badge: newProduct.badge,
      is_spicy: newProduct.isSpicy,
      is_available: newProduct.isAvailable,
      customization_groups: newProduct.customizationGroups,
    });
    if (error) {
      throw new Error(`Supabase createProduct failed: ${error.message}`);
    }
  }

  const store = getStore();
  store.products.unshift(newProduct);
  saveStore(store);
  return newProduct;
}

export async function updateProduct(id: string, updates: Partial<MenuItem>): Promise<MenuItem | null> {
  const store = getStore();
  const index = store.products.findIndex(p => p.id === id);
  const existing = index !== -1
    ? store.products[index]
    : (isSupabaseConfigured ? await getProductById(id) : null);
  if (!existing) return null;

  const updated: MenuItem = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured) {
    if (!hasSupabaseServiceRole || !supabaseAdmin) {
      throw new Error('Supabase write blocked: SUPABASE_SERVICE_ROLE_KEY environment variable is missing.');
    }
    const { error } = await supabaseAdmin.from('products').upsert({
      id: updated.id,
      category_id: updated.category,
      subcategory_id: updated.subCategoryId,
      name: updated.name,
      description: updated.description,
      price: updated.price,
      is_veg: updated.isVeg,
      image_url: updated.image,
      badge: updated.badge || null,
      is_spicy: updated.isSpicy,
      is_available: updated.isAvailable,
      customization_groups: updated.customizationGroups || [],
      updated_at: updated.updatedAt,
    }, { onConflict: 'id' });
    if (error) {
      throw new Error(`Supabase updateProduct failed: ${error.message}`);
    }
  }

  if (index !== -1) {
    store.products[index] = updated;
  } else {
    store.products.unshift(updated);
  }
  saveStore(store);

  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const store = getStore();
  const initialLen = store.products.length;
  const existedInStore = store.products.some(p => p.id === id);
  const existed = existedInStore || (isSupabaseConfigured ? Boolean(await getProductById(id)) : false);
  if (!existed) return false;

  if (isSupabaseConfigured) {
    if (!hasSupabaseServiceRole || !supabaseAdmin) {
      throw new Error('Supabase delete blocked: SUPABASE_SERVICE_ROLE_KEY environment variable is missing.');
    }
    const { error } = await supabaseAdmin.from('products').delete().eq('id', id);
    if (error) {
      throw new Error(`Supabase deleteProduct failed: ${error.message}`);
    }
  }

  store.products = store.products.filter(p => p.id !== id);
  saveStore(store);

  return store.products.length < initialLen || existed;
}

export async function bulkUpdateAddonOption(params: {
  action: 'remove' | 'edit';
  optionName: string;
  category?: MenuCategoryType;
  newName?: string;
  newPrice?: number;
}): Promise<number> {
  const targetName = params.optionName.trim().toLowerCase();
  if (!targetName) return 0;

  const allProducts = await getProducts();
  const now = new Date().toISOString();
  const changedProducts: MenuItem[] = [];

  for (const product of allProducts) {
    if (params.category === 'beverages' && product.category !== 'beverages') continue;
    if (params.category === 'desserts' && product.category !== 'desserts') continue;
    if (
      params.category &&
      params.category !== 'beverages' &&
      params.category !== 'desserts' &&
      (product.category === 'beverages' || product.category === 'desserts')
    ) {
      continue;
    }
    if (!product.customizationGroups || product.customizationGroups.length === 0) continue;

    let modified = false;
    const nextGroups = product.customizationGroups
      .map(grp => {
        const nextOptions = grp.options.flatMap(opt => {
          if (opt.name.trim().toLowerCase() !== targetName) {
            return [opt];
          }
          modified = true;
          if (params.action === 'remove') {
            return [];
          }
          return [
            {
              ...opt,
              name: params.newName?.trim() || opt.name,
              price: params.newPrice !== undefined ? Number(params.newPrice) : opt.price,
            },
          ];
        });
        return { ...grp, options: nextOptions };
      })
      .filter(grp => grp.options.length > 0);

    if (modified) {
      changedProducts.push({
        ...product,
        customizationGroups: nextGroups,
        updatedAt: now,
      });
    }
  }

  if (changedProducts.length === 0) return 0;

  if (isSupabaseConfigured) {
    if (!hasSupabaseServiceRole || !supabaseAdmin) {
      throw new Error('Supabase write blocked: SUPABASE_SERVICE_ROLE_KEY environment variable is missing.');
    }
    const rows = changedProducts.map(updated => ({
      id: updated.id,
      category_id: updated.category,
      subcategory_id: updated.subCategoryId,
      name: updated.name,
      description: updated.description,
      price: updated.price,
      is_veg: updated.isVeg,
      image_url: updated.image,
      badge: updated.badge || null,
      is_spicy: Boolean(updated.isSpicy),
      is_available: updated.isAvailable,
      customization_groups: updated.customizationGroups || [],
      updated_at: updated.updatedAt,
    }));
    const { error } = await supabaseAdmin.from('products').upsert(rows, { onConflict: 'id' });
    if (error) {
      throw new Error(`Supabase bulkUpdateAddonOption failed: ${error.message}`);
    }
  }

  const store = getStore();
  const changedMap = new Map(changedProducts.map(p => [p.id, p]));
  store.products = store.products.map(p => changedMap.get(p.id) || p);
  saveStore(store);

  return changedProducts.length;
}

// ==========================================
// ORDER METHODS
// ==========================================
export async function getOrders(): Promise<Order[]> {
  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false });

      if (!error && data) {
        return data.map((row: any) => ({
          id: row.id,
          orderNumber: row.order_number,
          customerName: row.customer_name,
          customerPhone: row.customer_phone,
          orderType: row.order_type,
          tableNumber: row.table_number || undefined,
          specialInstructions: row.special_instructions || undefined,
          subtotal: Number(row.subtotal),
          taxAmount: Number(row.tax_amount),
          totalAmount: Number(row.total_amount),
          status: row.status as OrderStatus,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
          items: (row.order_items || []).map((item: any) => ({
            productId: item.product_id,
            name: item.product_name,
            category: item.category,
            price: Number(item.price),
            quantity: Number(item.quantity),
            selectedOptions: item.selected_options || [],
            specialInstructions: item.special_instructions,
            itemTotal: Number(item.item_total),
          })),
        }));
      }
    } catch (err) {
      console.warn('Supabase getOrders fallback to local store:', err);
    }
  }

  const store = getStore();
  return [...store.orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getOrderById(idOrNumber: string): Promise<Order | null> {
  const orders = await getOrders();
  return orders.find(o => o.id === idOrNumber || o.orderNumber.toLowerCase() === idOrNumber.toLowerCase()) || null;
}

export async function createOrder(orderInput: {
  customerName: string;
  customerPhone: string;
  orderType: 'dine-in' | 'takeaway';
  tableNumber?: string;
  specialInstructions?: string;
  items: any[];
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
}): Promise<Order> {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const orderNumber = `C7-${randomSuffix}`;
  const now = new Date().toISOString();

  const newOrder: Order = {
    id: `ord-${Date.now()}-${randomSuffix}`,
    orderNumber,
    customerName: orderInput.customerName.trim(),
    customerPhone: orderInput.customerPhone.trim(),
    orderType: orderInput.orderType,
    tableNumber: orderInput.tableNumber?.trim() || (orderInput.orderType === 'dine-in' ? 'Table 1' : undefined),
    specialInstructions: orderInput.specialInstructions?.trim() || undefined,
    items: orderInput.items,
    subtotal: Math.round(orderInput.subtotal * 100) / 100,
    taxAmount: Math.round(orderInput.taxAmount * 100) / 100,
    totalAmount: Math.round(orderInput.totalAmount * 100) / 100,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };

  if (isSupabaseConfigured && (supabaseAdmin || supabase)) {
    try {
      const client = supabaseAdmin || supabase;
      const { data: insertedOrder, error: orderErr } = await client!
        .from('orders')
        .insert({
          order_number: newOrder.orderNumber,
          customer_name: newOrder.customerName,
          customer_phone: newOrder.customerPhone,
          order_type: newOrder.orderType,
          table_number: newOrder.tableNumber,
          special_instructions: newOrder.specialInstructions,
          subtotal: newOrder.subtotal,
          tax_amount: newOrder.taxAmount,
          total_amount: newOrder.totalAmount,
          status: newOrder.status,
        })
        .select()
        .single();

      if (!orderErr && insertedOrder) {
        newOrder.id = insertedOrder.id;

        const itemsToInsert = newOrder.items.map(item => ({
          order_id: insertedOrder.id,
          product_id: item.productId,
          product_name: item.name,
          category: item.category,
          price: item.price,
          quantity: item.quantity,
          selected_options: item.selectedOptions,
          special_instructions: item.specialInstructions,
          item_total: item.itemTotal,
        }));

        await client!.from('order_items').insert(itemsToInsert);
      }
    } catch (err) {
      console.warn('Supabase createOrder fallback:', err);
    }
  }

  const store = getStore();
  store.orders.unshift(newOrder);
  saveStore(store);

  return newOrder;
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order | null> {
  const store = getStore();
  let order = store.orders.find(o => o.id === orderId || o.orderNumber === orderId);
  if (!order && isSupabaseConfigured) {
    order = (await getOrderById(orderId)) || undefined;
    if (order) {
      store.orders.unshift(order);
    }
  }
  if (!order) return null;

  order.status = status;
  order.updatedAt = new Date().toISOString();

  if (isSupabaseConfigured) {
    if (!hasSupabaseServiceRole || !supabaseAdmin) {
      throw new Error('Supabase order update blocked: SUPABASE_SERVICE_ROLE_KEY environment variable is missing.');
    }
    const { error } = await supabaseAdmin
      .from('orders')
      .update({ status, updated_at: order.updatedAt })
      .eq('id', order.id);
    if (error) {
      throw new Error(`Supabase updateOrderStatus failed: ${error.message}`);
    }
  }

  saveStore(store);

  return order;
}
