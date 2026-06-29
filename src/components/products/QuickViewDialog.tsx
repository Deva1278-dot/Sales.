"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Product } from "@/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, getStockStatus } from "@/lib/utils";
import { buildWhatsAppOrderMessage, openWhatsApp } from "@/lib/whatsapp";
import { SITE_URL } from "@/lib/constants";

interface QuickViewDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickViewDialog({ product, open, onOpenChange }: QuickViewDialogProps) {
  const stock = getStockStatus(product.stock);

  const handleOrder = () => {
    const message = buildWhatsAppOrderMessage({
      productName: product.name,
      quantity: product.moq,
      color: product.colors[0],
      productUrl: `${SITE_URL}/products/${product.slug}`,
    });
    openWhatsApp(message);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{product.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="300px" />
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {product.is_new_arrival && <Badge variant="new">New</Badge>}
              {product.is_trending && <Badge variant="trending">Trending</Badge>}
              {stock.variant === "low-stock" && <Badge variant="lowStock">Low Stock</Badge>}
            </div>
            <p className="text-2xl font-bold text-gold">{formatPrice(product.price)}</p>
            <p className="text-sm text-silver-muted">{product.fabric} · MOQ: {product.moq} · {stock.label}</p>
            <p className="text-sm text-silver line-clamp-3">{product.description}</p>
            <div className="flex gap-2">
              <Button className="flex-1" onClick={handleOrder}>
                <MessageCircle className="h-4 w-4" /> WhatsApp Order
              </Button>
              <Button variant="outline" asChild>
                <Link href={`/products/${product.slug}`}>Full Details</Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
