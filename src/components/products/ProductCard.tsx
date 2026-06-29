"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Clock, Layers, Eye, Palette } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, formatCategory, getStockStatus, cn } from "@/lib/utils";
import { useWishlistStore } from "@/store";
import { QuickViewDialog } from "./QuickViewDialog";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  offerDiscount?: number;
  index?: number;
}

export function ProductCard({ product, offerDiscount, index = 0 }: ProductCardProps) {
  const { toggle, has } = useWishlistStore();
  const [quickView, setQuickView] = useState(false);
  const stockStatus = getStockStatus(product.stock);
  const isWishlisted = has(product.id);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
        className="group glass-card gold-border overflow-hidden hover-glow"
      >
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width:768px) 100vw, 25vw"
            loading="lazy"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.is_new_arrival && <Badge variant="new">New</Badge>}
            {product.is_trending && <Badge variant="trending">Trending</Badge>}
            {offerDiscount && <Badge variant="offer">{offerDiscount}% Off</Badge>}
            {stockStatus.variant === "low-stock" && <Badge variant="lowStock">Low Stock</Badge>}
          </div>

          <button
            type="button"
            onClick={() => toggle(product.id)}
            className={cn(
              "absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 backdrop-blur-sm transition-all hover:scale-110",
              isWishlisted ? "text-red-400" : "text-white"
            )}
            aria-label="Wishlist"
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          </button>

          <div className="absolute right-3 bottom-3 left-3 flex translate-y-4 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Button size="sm" variant="secondary" className="flex-1" onClick={() => setQuickView(true)}>
              <Eye className="h-3.5 w-3.5" /> Quick View
            </Button>
            <Button size="sm" className="flex-1" asChild>
              <Link href={`/products/${product.slug}`}>Details</Link>
            </Button>
          </div>
        </div>

        <div className="p-4">
          <p className="mb-1 text-xs font-medium tracking-wide text-gold uppercase">
            {formatCategory(product.category)}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-display text-lg font-semibold text-white transition-colors hover:text-gold">
              {product.name}
            </h3>
          </Link>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-xl font-bold text-gold">{formatPrice(product.price)}</span>
            <span className="text-xs text-silver-muted">MOQ: {product.moq}</span>
          </div>
          <div className="mt-3 space-y-1.5 text-sm text-silver-muted">
            <div className="flex items-center gap-2"><Layers className="h-3.5 w-3.5 text-gold" />{product.fabric}</div>
            <div className="flex items-center gap-2"><Palette className="h-3.5 w-3.5 text-gold" /><span className="truncate">{product.colors.join(", ")}</span></div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-gold" />{product.dispatch_days}d dispatch</div>
              <span className={cn(
                "text-xs font-medium",
                stockStatus.variant === "in-stock" && "text-emerald-400",
                stockStatus.variant === "low-stock" && "text-amber-400",
                stockStatus.variant === "out-of-stock" && "text-red-400"
              )}>{stockStatus.label}</span>
            </div>
          </div>
        </div>
      </motion.article>

      <QuickViewDialog product={product} open={quickView} onOpenChange={setQuickView} />
    </>
  );
}
