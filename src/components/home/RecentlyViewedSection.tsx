"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { ProductGrid } from "@/components/products/ProductGrid";
import { useRecentlyViewedStore } from "@/store";
import { fetchProducts } from "@/lib/data-client";

export function RecentlyViewedSection() {
  const items = useRecentlyViewedStore((s) => s.items);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!items.length) return;
    fetchProducts().then((all) => setProducts(all.filter((p) => items.includes(p.id)).slice(0, 4)));
  }, [items]);

  if (!products.length) return null;

  return (
    <section className="section-padding bg-card/30">
      <div className="container-custom">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Recently Viewed</h2>
            <p className="text-sm text-silver-muted">Continue browsing where you left off</p>
          </div>
          <Link href="/search" className="text-sm text-gold hover:underline">View all</Link>
        </div>
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
