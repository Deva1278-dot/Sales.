"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Tag } from "lucide-react";
import Link from "next/link";
import { Offer } from "@/types";

export function PromoBannerClient({ banners }: { banners: Offer[] }) {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const visible = banners.filter((b) => !dismissed.includes(b.id));

  if (visible.length === 0) return null;

  const banner = visible[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className={`relative overflow-hidden text-center text-sm ${
          banner.banner_type === "festival"
            ? "bg-gradient-to-r from-amber-900/80 via-gold/20 to-amber-900/80"
            : "bg-gradient-to-r from-emerald-900/80 via-emerald-800/40 to-emerald-900/80"
        }`}
      >
        <div className="container-custom flex items-center justify-center gap-3 px-4 py-2.5">
          {banner.banner_type === "festival" ? (
            <Sparkles className="h-4 w-4 shrink-0 text-gold" />
          ) : (
            <Tag className="h-4 w-4 shrink-0 text-emerald-400" />
          )}
          <Link href="/offers" className="hover:text-gold transition-colors">
            <span className="font-medium text-white">{banner.title}</span>
            <span className="mx-2 text-silver-muted">—</span>
            <span className="text-silver">{banner.description}</span>
            <span className="ml-2 font-bold text-gold">{banner.discount_percent}% OFF</span>
          </Link>
          <button
            type="button"
            onClick={() => setDismissed((d) => [...d, banner.id])}
            className="ml-auto shrink-0 rounded p-1 text-silver hover:text-white"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
