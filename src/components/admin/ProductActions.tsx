"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Copy, Eye, EyeOff, QrCode, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { SITE_URL } from "@/lib/constants";

interface ProductActionsProps {
  productId: string;
  isVisible: boolean;
  slug: string;
}

export function ProductActions({ productId, isVisible, slug }: ProductActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const productUrl = `${SITE_URL}/products/${slug}`;

  const runAction = async (action: string, data?: Record<string, unknown>) => {
    setLoading(action);
    try {
      const res = await fetch("/api/admin/products/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, id: productId, data }),
      });
      if (!res.ok) throw new Error("Action failed");
      if (action === "generate-qr") {
        setQrOpen(true);
      } else {
        router.refresh();
      }
    } catch {
      alert("Action failed");
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <div className="flex justify-end gap-1">
        <button type="button" disabled={!!loading} onClick={() => runAction("toggle-visibility", { visible: !isVisible })} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 hover:border-gold/30 disabled:opacity-50" title={isVisible ? "Hide" : "Show"}>
          {isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-amber-400" />}
        </button>
        <button type="button" disabled={!!loading} onClick={() => runAction("duplicate")} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 hover:border-gold/30 disabled:opacity-50" title="Duplicate">
          <Copy className="h-4 w-4" />
        </button>
        <button type="button" disabled={!!loading} onClick={() => runAction("generate-qr")} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 hover:border-gold/30 disabled:opacity-50" title="Generate QR">
          <QrCode className="h-4 w-4" />
        </button>
      </div>

      {qrOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setQrOpen(false)}>
          <div className="relative rounded-2xl bg-card p-8 text-center gold-border" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setQrOpen(false)} className="absolute top-4 right-4 text-silver-muted hover:text-white"><X className="h-5 w-5" /></button>
            <p className="mb-4 font-semibold text-white">Product QR Code</p>
            <div className="rounded-xl bg-white p-4 inline-block"><QRCodeSVG value={productUrl} size={200} level="H" includeMargin /></div>
            <p className="mt-4 text-sm text-gold break-all">{productUrl}</p>
          </div>
        </div>
      )}
    </>
  );
}
