-- =========================================================
-- CAFE 7 - PREMIUM DIGITAL MENU & ORDERING SYSTEM SCHEMA
-- Run this in your Supabase SQL Editor
-- =========================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. CATEGORIES (BURGERS & BEVERAGES)
CREATE TABLE IF NOT EXISTS public.categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. SUBCATEGORIES
CREATE TABLE IF NOT EXISTS public.subcategories (
    id TEXT PRIMARY KEY,
    category_id TEXT REFERENCES public.categories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. MENU PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY DEFAULT ('prod_' || substr(md5(random()::text), 1, 10)),
    category_id TEXT REFERENCES public.categories(id) ON DELETE CASCADE,
    subcategory_id TEXT REFERENCES public.subcategories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    is_veg BOOLEAN DEFAULT TRUE,
    image_url TEXT,
    badge TEXT,
    is_spicy BOOLEAN DEFAULT FALSE,
    is_available BOOLEAN DEFAULT TRUE,
    customization_groups JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. CUSTOMER ORDERS
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    order_type TEXT NOT NULL CHECK (order_type IN ('dine-in', 'takeaway')),
    table_number TEXT,
    special_instructions TEXT,
    subtotal NUMERIC(10, 2) NOT NULL,
    tax_amount NUMERIC(10, 2) NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'preparing', 'ready', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. ORDER ITEMS
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id TEXT,
    product_name TEXT NOT NULL,
    category TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    selected_options JSONB DEFAULT '[]'::jsonb,
    special_instructions TEXT,
    item_total NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- 8. POLICIES
-- Categories: Anyone can read active categories
CREATE POLICY "Public can view active categories" ON public.categories
    FOR SELECT USING (is_active = TRUE);

-- Products: Anyone can read available products
CREATE POLICY "Public can view available products" ON public.products
    FOR SELECT USING (is_available = TRUE);

-- Orders: Anyone can create (place) an order
CREATE POLICY "Public can insert orders" ON public.orders
    FOR INSERT WITH CHECK (TRUE);

-- Order Items: Anyone can insert order items
CREATE POLICY "Public can insert order items" ON public.order_items
    FOR INSERT WITH CHECK (TRUE);

-- Orders: Customer can read their order by ID or order_number
CREATE POLICY "Public can view specific order" ON public.orders
    FOR SELECT USING (TRUE);

CREATE POLICY "Public can view specific order items" ON public.order_items
    FOR SELECT USING (TRUE);

-- 9. SEED DEFAULT CATEGORIES
INSERT INTO public.categories (id, name, slug, display_order)
VALUES 
    ('savories', 'Savories', 'savories', 1),
    ('burgers', 'Burgers', 'burgers', 2),
    ('beverages', 'Beverages', 'beverages', 3)
ON CONFLICT (id) DO NOTHING;

-- Seed Subcategories for Savories
INSERT INTO public.subcategories (id, category_id, name, slug, display_order)
VALUES 
    ('chicken-crunch', 'savories', 'Chicken Crunch Burgers', 'chicken-crunch', 1),
    ('grilled-chicken', 'savories', 'Gourmet Grilled Burgers', 'grilled-chicken', 2),
    ('veg-burgers', 'savories', 'Veg Delight Burgers', 'veg-burgers', 3),
    ('wraps', 'savories', 'Wraps & Shawarma', 'wraps', 4),
    ('appetizers', 'savories', 'Appetizers & Starters', 'appetizers', 5),
    ('chicken-wings', 'savories', 'Crispy Wings', 'chicken-wings', 6),
    ('chicken-tenders', 'savories', 'Chicken Tenders', 'chicken-tenders', 7),
    ('fries', 'savories', 'Fries & Loaded Fries', 'fries', 8),
    ('combos', 'savories', 'Chef Combos & Meals', 'combos', 9)
ON CONFLICT (id) DO NOTHING;

-- Seed Subcategories for Beverages
INSERT INTO public.subcategories (id, category_id, name, slug, display_order)
VALUES 
    ('hot-coffee', 'beverages', 'Hot & Cold Coffee', 'hot-coffee', 1),
    ('cold-coffee', 'beverages', 'Cold Coffee', 'cold-coffee', 2),
    ('milkshakes', 'beverages', 'Signature Milkshakes', 'milkshakes', 3),
    ('mojitos', 'beverages', 'Sparkling Mojitos', 'mojitos', 4),
    ('fresh-juices', 'beverages', 'Fresh Juices & Coolers', 'fresh-juices', 5),
    ('iced-tea', 'beverages', 'Artisan Iced Tea', 'iced-tea', 6),
    ('soft-drinks', 'beverages', 'Chilled Soft Drinks', 'soft-drinks', 7)
ON CONFLICT (id) DO NOTHING;

-- Default Admin initial user: cafe7
INSERT INTO public.admin_users (username, password_hash, role)
VALUES ('cafe7', '$2b$10$8QnR2B.cC1v/htddU7KfuOa6SW/MxRXmd.81TUYIXOjxARhZFknTu', 'admin')
ON CONFLICT (username) DO NOTHING;

-- Supabase Storage bucket for product images:
INSERT INTO storage.buckets (id, name, public) 
VALUES ('menu-images', 'menu-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Access for Menu Images" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'menu-images');
