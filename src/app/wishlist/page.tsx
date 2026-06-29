"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Product } from "@/types";
import { ProductGrid } from "@/components/products/ProductGrid";
import { useWishlistStore } from "@/store";
import { fetchProducts } from "@/lib/data-client";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then((all) => {
      setProducts(all.filter((p) => items.includes(p.id)));
      setLoading(false);
    });
  }, [items]);

  if (loading) return <div className="section-padding"><div className="container-custom h-64 animate-pulse rounded-2xl bg-card" /></div>;

  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-2 font-display text-3xl font-bold text-white">My Wishlist</h1>
        <p className="mb-10 text-silver-muted">{products.length} saved items</p>
        {products.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <Heart className="mb-4 h-12 w-12 text-silver-muted" />
            <p className="mb-4 text-silver-muted">Your wishlist is empty</p>
            <Button asChild><Link href="/collections">Browse Collections</Link></Button>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}
