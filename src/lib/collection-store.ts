import { Collection } from "@/types";

export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: "col-1",
    name: "Premium Silk Collection",
    slug: "premium-silk",
    description: "Handpicked premium silk sarees for high-margin retail",
    image_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=90",
    banner_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&q=90",
    product_ids: ["1", "2", "10"],
    sort_order: 1,
    is_visible: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-06-01T00:00:00Z",
  },
  {
    id: "col-2",
    name: "Wedding Elegance",
    slug: "wedding-elegance",
    description: "Bridal and wedding sarees for premium retail stores",
    image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=90",
    banner_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1920&q=90",
    product_ids: ["6", "11"],
    sort_order: 2,
    is_visible: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-06-01T00:00:00Z",
  },
  {
    id: "col-3",
    name: "Festival Fiesta",
    slug: "festival-fiesta",
    description: "Festive sarees for seasonal celebrations",
    image_url: "https://images.unsplash.com/photo-1617629637577-ff1b9d0c1f1e?w=800&q=90",
    banner_url: "https://images.unsplash.com/photo-1617629637577-ff1b9d0c1f1e?w=1920&q=90",
    product_ids: ["7", "12"],
    sort_order: 3,
    is_visible: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-06-01T00:00:00Z",
  },
  {
    id: "col-4",
    name: "Daily Wear Essentials",
    slug: "daily-wear-essentials",
    description: "Volume wholesale daily wear collection",
    image_url: "https://images.unsplash.com/photo-1583391733981-5c3c918b4b4e?w=800&q=90",
    banner_url: "https://images.unsplash.com/photo-1583391733981-5c3c918b4b4e?w=1920&q=90",
    product_ids: ["3", "4", "8"],
    sort_order: 4,
    is_visible: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-06-01T00:00:00Z",
  },
];

let collectionsStore: Collection[] = [...MOCK_COLLECTIONS];

export function getCollectionsStore(): Collection[] {
  return collectionsStore;
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collectionsStore.find((c) => c.slug === slug);
}

export function addCollection(data: Omit<Collection, "id" | "created_at" | "updated_at">): Collection {
  const now = new Date().toISOString();
  const col: Collection = { ...data, id: `col-${Date.now()}`, created_at: now, updated_at: now };
  collectionsStore = [...collectionsStore, col];
  return col;
}

export function updateCollection(id: string, data: Partial<Collection>): Collection | null {
  const i = collectionsStore.findIndex((c) => c.id === id);
  if (i === -1) return null;
  collectionsStore[i] = { ...collectionsStore[i], ...data, updated_at: new Date().toISOString() };
  return collectionsStore[i];
}

export function deleteCollection(id: string): boolean {
  const len = collectionsStore.length;
  collectionsStore = collectionsStore.filter((c) => c.id !== id);
  return collectionsStore.length < len;
}
