"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus, QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatPrice, formatCategory, getStockStatus, cn } from "@/lib/utils";
import { buildWhatsAppOrderMessage, openWhatsApp } from "@/lib/whatsapp";

interface ProductDetailsProps {
  product: Product;
  productUrl: string;
}

export function ProductDetails({ product, productUrl }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(product.moq);
  const [color, setColor] = useState(product.colors[0] || "");
  const [notes, setNotes] = useState("");
  const [showQR, setShowQR] = useState(false);
  const stock = getStockStatus(product.stock);

  const handleOrder = () => {
    openWhatsApp(buildWhatsAppOrderMessage({
      productName: product.name,
      quantity,
      color,
      notes,
      productUrl,
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex flex-wrap gap-2">
          {product.is_new_arrival && <Badge variant="new">New Arrival</Badge>}
          {product.is_trending && <Badge variant="trending">Trending</Badge>}
          {stock.variant === "low-stock" && <Badge variant="lowStock">Low Stock</Badge>}
        </div>
        <p className="text-sm font-medium tracking-wide text-gold uppercase">{formatCategory(product.category)}</p>
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{product.name}</h1>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-gold">{formatPrice(product.price)}</span>
        <span className="text-sm text-silver-muted">wholesale · MOQ {product.moq}</span>
      </div>

      <div className="grid gap-3 rounded-2xl border border-white/10 bg-card p-4 text-sm sm:grid-cols-2">
        <Row label="Fabric" value={product.fabric} />
        <Row label="Length" value={product.length || "6.3 meters"} />
        <Row label="Blouse" value={product.blouse_included ? "Included" : "Not Included"} />
        <Row label="Dispatch" value={`${product.dispatch_days} business days`} />
        <Row label="Stock" value={`${product.stock} units`} />
        <Row label="Status" value={stock.label} highlight={stock.variant} />
      </div>

      {product.description && <p className="leading-relaxed text-silver-muted">{product.description}</p>}

      <div>
        <label className="mb-2 block text-sm font-medium text-silver">Available Colours</label>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button key={c} type="button" onClick={() => setColor(c)} className={cn("rounded-xl border px-4 py-2 text-sm transition-all", color === c ? "border-gold bg-gold/10 text-gold" : "border-white/10 hover:border-gold/30")}>{c}</button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-silver">Quantity (min {product.moq})</label>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(product.moq, quantity - 1))}><Minus className="h-4 w-4" /></Button>
          <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
          <Button variant="outline" size="icon" onClick={() => setQuantity(Math.min(product.stock || 999, quantity + 1))}><Plus className="h-4 w-4" /></Button>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block text-sm font-medium text-silver">Notes</label>
        <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Special requirements..." />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button variant="whatsapp" size="lg" className="flex-1" onClick={handleOrder} disabled={product.stock <= 0}>
          <MessageCircle className="h-5 w-5" /> Order via WhatsApp
        </Button>
        <Button variant="outline" size="lg" onClick={() => setShowQR(!showQR)}>
          <QrCode className="h-5 w-5" /> {showQR ? "Hide" : "Show"} QR
        </Button>
      </div>

      {showQR && (
        <div className="glass-card flex flex-col items-center gap-4 p-6 text-center">
          <p className="text-sm text-silver-muted">Scan to open this product page</p>
          <div className="rounded-xl bg-white p-4"><QRCodeSVG value={productUrl} size={180} level="H" includeMargin /></div>
          <p className="max-w-xs truncate text-xs text-silver-muted">{productUrl}</p>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: string }) {
  return (
    <div className="flex justify-between gap-4 sm:block">
      <span className="text-silver-muted">{label}</span>
      <span className={cn("font-medium text-white",
        highlight === "low-stock" && "text-amber-400",
        highlight === "out-of-stock" && "text-red-400",
        highlight === "in-stock" && "text-emerald-400"
      )}>{value}</span>
    </div>
  );
}
