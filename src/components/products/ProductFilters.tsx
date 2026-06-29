"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, COLORS, FABRICS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProductFiltersBar({ className }: { className?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const update = useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (!v) params.delete(k);
      else params.set(k, v);
    });
    router.push(`?${params.toString()}`, { scroll: false });
  }, [router, searchParams]);

  const handleSearchChange = (value: string) => {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => update({ q: value || null }), 300);
  };

  const sp = {
    q: searchParams.get("q") || "",
    category: searchParams.get("category") || "",
    color: searchParams.get("color") || "",
    fabric: searchParams.get("fabric") || "",
    sort: searchParams.get("sort") || "newest",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
  };

  const hasFilters = sp.category || sp.color || sp.fabric || sp.minPrice || sp.maxPrice;

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-silver-muted" />
          <Input
            key={sp.q}
            placeholder="Search name, fabric, colour..."
            defaultValue={sp.q}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-11"
          />
        </div>
        <select
          value={sp.sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="h-11 rounded-xl border border-white/10 bg-card px-4 text-sm text-white"
        >
          <option value="newest">Newest</option>
          <option value="popular">Popular</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </Button>
      </div>

      {showFilters && (
        <div className="glass-card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-5">
          <FilterSelect label="Category" value={sp.category} onChange={(v) => update({ category: v })} options={[{ value: "", label: "All" }, ...CATEGORIES.map((c) => ({ value: c.slug, label: c.name }))]} />
          <FilterSelect label="Colour" value={sp.color} onChange={(v) => update({ color: v })} options={[{ value: "", label: "All" }, ...COLORS.map((c) => ({ value: c, label: c }))]} />
          <FilterSelect label="Fabric" value={sp.fabric} onChange={(v) => update({ fabric: v })} options={[{ value: "", label: "All" }, ...FABRICS.map((f) => ({ value: f, label: f }))]} />
          <div>
            <label className="mb-1 block text-xs text-silver-muted">Min Price</label>
            <Input type="number" placeholder="₹500" defaultValue={sp.minPrice} onChange={(e) => update({ minPrice: e.target.value || null })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-silver-muted">Max Price</label>
            <Input type="number" placeholder="₹10000" defaultValue={sp.maxPrice} onChange={(e) => update({ maxPrice: e.target.value || null })} />
          </div>
          {hasFilters && (
            <button type="button" onClick={() => update({ category: null, color: null, fabric: null, minPrice: null, maxPrice: null })} className="flex items-center gap-1 text-sm text-gold sm:col-span-2 lg:col-span-5">
              <X className="h-4 w-4" /> Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string | null) => void; options: { value: string; label: string }[] }) {
  return (
    <div>
      <label className="mb-1 block text-xs text-silver-muted">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value || null)} className="h-11 w-full rounded-xl border border-white/10 bg-card px-3 text-sm text-white">
        {options.map((o) => <option key={o.value || "all"} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}
