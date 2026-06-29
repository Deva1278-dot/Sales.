-- DEVADHARSHAN Wholesale Platform - Supabase Schema (Extended)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Collections
CREATE TABLE IF NOT EXISTS collections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  banner_url TEXT,
  product_ids TEXT[] DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  collection_ids TEXT[] DEFAULT '{}',
  price NUMERIC(10, 2) NOT NULL,
  fabric TEXT NOT NULL,
  description TEXT,
  stock INTEGER NOT NULL DEFAULT 0,
  moq INTEGER NOT NULL DEFAULT 5,
  dispatch_days INTEGER NOT NULL DEFAULT 2,
  images TEXT[] DEFAULT '{}',
  video TEXT,
  colors TEXT[] DEFAULT '{}',
  length TEXT DEFAULT '6.3 meters',
  blouse_included BOOLEAN DEFAULT false,
  is_new_arrival BOOLEAN DEFAULT false,
  is_trending BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  is_visible BOOLEAN DEFAULT true,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Website Settings (singleton row)
CREATE TABLE IF NOT EXISTS website_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  business_name TEXT NOT NULL DEFAULT 'DEVADHARSHAN',
  tagline TEXT,
  logo_url TEXT,
  phone TEXT,
  whatsapp TEXT,
  email TEXT,
  address TEXT,
  google_map_embed TEXT,
  business_hours TEXT,
  instagram TEXT,
  facebook TEXT,
  youtube TEXT,
  privacy_policy TEXT,
  terms TEXT,
  footer_text TEXT,
  hero_banner_image TEXT,
  hero_banner_title TEXT,
  hero_banner_subtitle TEXT,
  popup_banner_active BOOLEAN DEFAULT false,
  popup_banner_image TEXT,
  popup_banner_link TEXT,
  homepage_slider JSONB DEFAULT '[]',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT single_settings_row CHECK (id = 1)
);

-- Offers
CREATE TABLE IF NOT EXISTS offers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  discount_percent INTEGER NOT NULL DEFAULT 0,
  product_ids TEXT[] DEFAULT '{}',
  active BOOLEAN DEFAULT true,
  banner_type TEXT DEFAULT 'discount' CHECK (banner_type IN ('discount', 'festival')),
  banner_image TEXT,
  starts_at TIMESTAMPTZ DEFAULT NOW(),
  ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  color TEXT,
  notes TEXT,
  customer_name TEXT,
  customer_phone TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'dispatched', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customers
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  shop_name TEXT,
  city TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  shop_name TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  text TEXT NOT NULL,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_flags ON products(is_new_arrival, is_trending, is_featured);
CREATE INDEX IF NOT EXISTS idx_products_visible ON products(is_visible);
CREATE INDEX IF NOT EXISTS idx_collections_slug ON collections(slug);
CREATE INDEX IF NOT EXISTS idx_collections_sort ON collections(sort_order);
CREATE INDEX IF NOT EXISTS idx_categories_sort ON categories(sort_order);

-- RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read visible products" ON products FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read collections" ON collections FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read settings" ON website_settings FOR SELECT USING (true);
CREATE POLICY "Public read active offers" ON offers FOR SELECT USING (active = true);
CREATE POLICY "Public read featured reviews" ON reviews FOR SELECT USING (true);

CREATE POLICY "Admin manage products" ON products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin manage categories" ON categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin manage collections" ON collections FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin manage settings" ON website_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin manage offers" ON offers FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin manage orders" ON orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin manage customers" ON customers FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin manage reviews" ON reviews FOR ALL USING (auth.role() = 'authenticated');

-- Seed categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Soft Silk', 'soft-silk', 'Luxurious soft silk sarees', 1),
  ('Blended Silk', 'blended-silk', 'Premium blended silk', 2),
  ('Wedding', 'wedding', 'Bridal and wedding collections', 3),
  ('Festival', 'festival', 'Festive sarees', 4),
  ('Fancy', 'fancy', 'Designer fancy sarees', 5),
  ('Daily Wear', 'daily-wear', 'Comfortable daily wear', 6),
  ('Cotton', 'cotton', 'Breathable cotton sarees', 7)
ON CONFLICT (slug) DO NOTHING;

-- Seed default settings
INSERT INTO website_settings (id, business_name, tagline) VALUES (1, 'DEVADHARSHAN', 'Lower Price. Higher Profit.')
ON CONFLICT (id) DO NOTHING;
