export type CategorySlug =
  | "soft-silk"
  | "blended-silk"
  | "wedding"
  | "festival"
  | "fancy"
  | "daily-wear"
  | "cotton";

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  banner_url: string | null;
  product_ids: string[];
  sort_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  collection_ids: string[];
  price: number;
  fabric: string;
  description: string | null;
  stock: number;
  moq: number;
  dispatch_days: number;
  images: string[];
  video: string | null;
  colors: string[];
  length: string | null;
  blouse_included: boolean;
  is_new_arrival: boolean;
  is_trending: boolean;
  is_featured: boolean;
  is_visible: boolean;
  is_premium: boolean;
  created_at: string;
  updated_at: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string | null;
  discount_percent: number;
  product_ids: string[];
  active: boolean;
  banner_type: "discount" | "festival";
  banner_image: string | null;
  starts_at: string;
  ends_at: string;
  created_at: string;
}

export interface Order {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  color: string | null;
  notes: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  status: "pending" | "confirmed" | "dispatched" | "cancelled";
  created_at: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  shop_name: string | null;
  city: string | null;
  created_at: string;
}

export interface Review {
  id: string;
  name: string;
  shop_name: string;
  rating: number;
  text: string;
  featured: boolean;
  created_at: string;
}

export interface WebsiteSettings {
  business_name: string;
  tagline: string;
  logo_url: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  google_map_embed: string;
  business_hours: string;
  instagram: string;
  facebook: string;
  youtube: string;
  privacy_policy: string;
  terms: string;
  footer_text: string;
  hero_banner_image: string;
  hero_banner_title: string;
  hero_banner_subtitle: string;
  popup_banner_active: boolean;
  popup_banner_image: string;
  popup_banner_link: string;
  homepage_slider: { image: string; title: string; link: string }[];
  updated_at: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  photo: string | null;
  language: string;
  notifications: boolean;
  dark_mode: boolean;
}

export interface ProductFilters {
  search?: string;
  category?: CategorySlug | "";
  collection?: string;
  color?: string;
  fabric?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "newest" | "popular" | "price-asc" | "price-desc";
  newArrivals?: boolean;
  trending?: boolean;
  visibleOnly?: boolean;
}

export interface DashboardAnalytics {
  totalProducts: number;
  visibleProducts: number;
  lowStock: number;
  outOfStock: number;
  newArrivals: number;
  trending: number;
  totalOrders: number;
  pendingOrders: number;
  totalCustomers: number;
  totalRevenue: number;
  totalCollections: number;
  totalCategories: number;
}

export interface SearchSuggestion {
  type: "product" | "category" | "fabric";
  label: string;
  href: string;
}
