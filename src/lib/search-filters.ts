import { CategorySlug, ProductFilters } from "@/types";

export function parseFiltersFromSearchParams(
  searchParams: Record<string, string | string[] | undefined>
): ProductFilters {
  const get = (key: string) => {
    const v = searchParams[key];
    return typeof v === "string" ? v : undefined;
  };

  return {
    search: get("q"),
    category: get("category") as CategorySlug | undefined,
    color: get("color"),
    fabric: get("fabric"),
    minPrice: get("minPrice") ? Number(get("minPrice")) : undefined,
    maxPrice: get("maxPrice") ? Number(get("maxPrice")) : undefined,
    sort: (get("sort") as ProductFilters["sort"]) || "newest",
  };
}
