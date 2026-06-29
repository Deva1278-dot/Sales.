import { getProductsStore } from "@/lib/product-store";
import { getCollectionsStore } from "@/lib/collection-store";
import { getCategoriesStore } from "@/lib/category-store";
import { getSettingsStore } from "@/lib/settings-store";
import { MOCK_OFFERS, MOCK_REVIEWS, MOCK_ORDERS, MOCK_CUSTOMERS } from "@/lib/mock-data";
import {
  Product, Offer, ProductFilters, Review, Order, Customer,
  DashboardAnalytics, Collection, Category, WebsiteSettings, SearchSuggestion,
} from "@/types";

function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  let result = [...products];

  if (filters.visibleOnly !== false) {
    result = result.filter((p) => p.is_visible !== false);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colors.some((c) => c.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }
  if (filters.category) result = result.filter((p) => p.category === filters.category);
  if (filters.collection) result = result.filter((p) => p.collection_ids.includes(filters.collection!));
  if (filters.color) {
    result = result.filter((p) =>
      p.colors.some((c) => c.toLowerCase() === filters.color!.toLowerCase())
    );
  }
  if (filters.fabric) {
    result = result.filter((p) =>
      p.fabric.toLowerCase().includes(filters.fabric!.toLowerCase())
    );
  }
  if (filters.minPrice !== undefined) result = result.filter((p) => p.price >= filters.minPrice!);
  if (filters.maxPrice !== undefined) result = result.filter((p) => p.price <= filters.maxPrice!);
  if (filters.newArrivals) result = result.filter((p) => p.is_new_arrival);
  if (filters.trending) result = result.filter((p) => p.is_trending);

  switch (filters.sort) {
    case "price-asc": result.sort((a, b) => a.price - b.price); break;
    case "price-desc": result.sort((a, b) => b.price - a.price); break;
    case "popular": result.sort((a, b) => Number(b.is_trending) - Number(a.is_trending)); break;
    default:
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
  return result;
}

async function fetchFromSupabase(filters: ProductFilters): Promise<Product[] | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  let query = supabase.from("products").select("*").eq("is_visible", true);

  if (filters.category) query = query.eq("category", filters.category);
  if (filters.fabric) query = query.ilike("fabric", `%${filters.fabric}%`);
  if (filters.minPrice !== undefined) query = query.gte("price", filters.minPrice);
  if (filters.maxPrice !== undefined) query = query.lte("price", filters.maxPrice);
  if (filters.newArrivals) query = query.eq("is_new_arrival", true);
  if (filters.trending) query = query.eq("is_trending", true);

  const { data, error } = await query;
  if (error || !data) return null;
  return filterProducts(data as Product[], filters);
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const supabaseProducts = await fetchFromSupabase(filters);
  if (supabaseProducts) return supabaseProducts;
  return filterProducts(getProductsStore(), { visibleOnly: true, ...filters });
}

export async function getAllProductsAdmin(): Promise<Product[]> {
  return filterProducts(getProductsStore(), { visibleOnly: false });
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase.from("products").select("*").eq("slug", slug).eq("is_visible", true).single();
    if (!error && data) return data as Product;
  }

  const p = getProductsStore().find((p) => p.slug === slug && p.is_visible !== false);
  return p ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
    if (!error && data) return data as Product;
  }
  return getProductsStore().find((p) => p.id === id) ?? null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await getProducts()).filter((p) => p.is_featured).slice(0, 8);
}

export async function getNewArrivals(): Promise<Product[]> {
  return getProducts({ newArrivals: true, sort: "newest" });
}

export async function getTrendingProducts(): Promise<Product[]> {
  return getProducts({ trending: true, sort: "popular" });
}

export async function getPremiumProducts(): Promise<Product[]> {
  return (await getProducts()).filter((p) => p.is_premium).slice(0, 8);
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  return getProducts({ category: category as ProductFilters["category"] });
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const products = await getProducts({ category: product.category });
  return products.filter((p) => p.id !== product.id).slice(0, limit);
}

export async function getCollections(visibleOnly = true): Promise<Collection[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    let query = supabase.from("collections").select("*").order("sort_order");
    if (visibleOnly) query = query.eq("is_visible", true);
    const { data, error } = await query;
    if (!error && data?.length) return data as Collection[];
  }

  let cols = getCollectionsStore();
  if (visibleOnly) cols = cols.filter((c) => c.is_visible);
  return cols.sort((a, b) => a.sort_order - b.sort_order);
}

export async function getCollectionBySlug(slug: string): Promise<Collection | null> {
  const cols = await getCollections(false);
  return cols.find((c) => c.slug === slug) ?? null;
}

export async function getCategories(visibleOnly = true): Promise<Category[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    let query = supabase.from("categories").select("*").order("sort_order");
    if (visibleOnly) query = query.eq("is_visible", true);
    const { data, error } = await query;
    if (!error && data?.length) return data as Category[];
  }

  let cats = getCategoriesStore();
  if (visibleOnly) cats = cats.filter((c) => c.is_visible);
  return cats.sort((a, b) => a.sort_order - b.sort_order);
}

export async function getSettings(): Promise<WebsiteSettings> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase.from("website_settings").select("*").eq("id", 1).single();
    if (!error && data) return data as WebsiteSettings;
  }
  return getSettingsStore();
}

export async function getOffers(): Promise<Offer[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase.from("offers").select("*").eq("active", true).order("created_at", { ascending: false });
    if (!error && data?.length) return data as Offer[];
  }
  return MOCK_OFFERS;
}

export async function getActiveBanners(): Promise<Offer[]> {
  return (await getOffers()).filter((o) => o.active);
}

export async function getReviews(featuredOnly = false): Promise<Review[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    let query = supabase.from("reviews").select("*").order("created_at", { ascending: false });
    if (featuredOnly) query = query.eq("featured", true);
    const { data, error } = await query;
    if (!error && data?.length) return data as Review[];
  }
  return featuredOnly ? MOCK_REVIEWS.filter((r) => r.featured) : MOCK_REVIEWS;
}

export async function getOrders(): Promise<Order[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (!error && data?.length) return data as Order[];
  }
  return MOCK_ORDERS;
}

export async function getCustomers(): Promise<Customer[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase.from("customers").select("*").order("created_at", { ascending: false });
    if (!error && data?.length) return data as Customer[];
  }
  return MOCK_CUSTOMERS;
}

export async function getSearchSuggestions(query: string): Promise<SearchSuggestion[]> {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  const products = await getProducts({ search: query });
  const categories = await getCategories();
  const suggestions: SearchSuggestion[] = [];

  products.slice(0, 5).forEach((p) => {
    suggestions.push({ type: "product", label: p.name, href: `/products/${p.slug}` });
  });

  categories
    .filter((c) => c.name.toLowerCase().includes(q))
    .slice(0, 3)
    .forEach((c) => {
      suggestions.push({ type: "category", label: c.name, href: `/categories/${c.slug}` });
    });

  const fabrics = [...new Set(products.map((p) => p.fabric))];
  fabrics
    .filter((f) => f.toLowerCase().includes(q))
    .slice(0, 3)
    .forEach((f) => {
      suggestions.push({ type: "fabric", label: f, href: `/search?fabric=${encodeURIComponent(f)}` });
    });

  return suggestions.slice(0, 8);
}

export async function getDashboardAnalytics(): Promise<DashboardAnalytics> {
  const [products, orders, customers, collections, categories] = await Promise.all([
    getAllProductsAdmin(),
    getOrders(),
    getCustomers(),
    getCollections(false),
    getCategories(false),
  ]);

  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => {
      const product = products.find((p) => p.id === o.product_id);
      return sum + (product?.price ?? 0) * o.quantity;
    }, 0);

  return {
    totalProducts: products.length,
    visibleProducts: products.filter((p) => p.is_visible).length,
    lowStock: products.filter((p) => p.stock > 0 && p.stock <= 10).length,
    outOfStock: products.filter((p) => p.stock <= 0).length,
    newArrivals: products.filter((p) => p.is_new_arrival).length,
    trending: products.filter((p) => p.is_trending).length,
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === "pending").length,
    totalCustomers: customers.length,
    totalRevenue: revenue,
    totalCollections: collections.length,
    totalCategories: categories.length,
  };
}
