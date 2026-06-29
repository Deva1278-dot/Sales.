import { Product } from "@/types";
import { MOCK_PRODUCTS } from "@/lib/mock-data";

let productsStore: Product[] = MOCK_PRODUCTS.map((p) => ({
  ...p,
  collection_ids: [],
  is_visible: true,
  is_premium: ["1", "2", "6", "10"].includes(p.id),
}));

export function getProductsStore(): Product[] {
  return productsStore;
}

export function setProductsStore(products: Product[]) {
  productsStore = products;
}

export function getProductFromStore(id: string): Product | undefined {
  return productsStore.find((p) => p.id === id);
}

export function getProductBySlugFromStore(slug: string): Product | undefined {
  return productsStore.find((p) => p.slug === slug);
}

export function addProductToStore(product: Omit<Product, "id" | "created_at" | "updated_at">): Product {
  const now = new Date().toISOString();
  const newProduct: Product = {
    ...product,
    collection_ids: product.collection_ids ?? [],
    is_visible: product.is_visible ?? true,
    is_premium: product.is_premium ?? false,
    id: String(Date.now()),
    created_at: now,
    updated_at: now,
  };
  productsStore = [newProduct, ...productsStore];
  return newProduct;
}

export function updateProductInStore(id: string, data: Partial<Product>): Product | null {
  const index = productsStore.findIndex((p) => p.id === id);
  if (index === -1) return null;
  productsStore[index] = {
    ...productsStore[index],
    ...data,
    updated_at: new Date().toISOString(),
  };
  return productsStore[index];
}

export function duplicateProductInStore(id: string): Product | null {
  const product = productsStore.find((p) => p.id === id);
  if (!product) return null;
  const now = new Date().toISOString();
  const copy: Product = {
    ...product,
    id: String(Date.now()),
    name: `${product.name} (Copy)`,
    slug: `${product.slug}-copy-${Date.now()}`,
    created_at: now,
    updated_at: now,
  };
  productsStore = [copy, ...productsStore];
  return copy;
}

export function deleteProductFromStore(id: string): boolean {
  const len = productsStore.length;
  productsStore = productsStore.filter((p) => p.id !== id);
  return productsStore.length < len;
}
