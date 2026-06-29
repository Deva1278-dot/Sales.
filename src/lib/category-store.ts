import { Category, CategorySlug } from "@/types";
import { CATEGORIES } from "@/lib/constants";

let categoriesStore: Category[] = CATEGORIES.map((c, i) => ({
  id: `cat-${i + 1}`,
  name: c.name,
  slug: c.slug,
  description: c.description,
  image_url: c.image,
  sort_order: i + 1,
  is_visible: true,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
}));

export function getCategoriesStore(): Category[] {
  return categoriesStore;
}

export function getCategoryBySlug(slug: CategorySlug): Category | undefined {
  return categoriesStore.find((c) => c.slug === slug);
}

export function updateCategory(id: string, data: Partial<Category>): Category | null {
  const i = categoriesStore.findIndex((c) => c.id === id);
  if (i === -1) return null;
  categoriesStore[i] = { ...categoriesStore[i], ...data, updated_at: new Date().toISOString() };
  return categoriesStore[i];
}

export function reorderCategories(orderedIds: string[]): void {
  categoriesStore = orderedIds
    .map((id, index) => {
      const cat = categoriesStore.find((c) => c.id === id);
      return cat ? { ...cat, sort_order: index + 1 } : null;
    })
    .filter(Boolean) as Category[];
}
