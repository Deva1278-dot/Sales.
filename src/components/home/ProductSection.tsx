"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";

interface ProductSectionProps {
  title: string;
  subtitle: string;
  products: Product[];
  viewAllHref: string;
  offerMap?: Record<string, number>;
}

export function ProductSection({ title, subtitle, products, viewAllHref, offerMap }: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
            <p className="mt-2 text-silver-muted">{subtitle}</p>
          </div>
          <Button variant="outline" asChild>
            <Link href={viewAllHref}>View All <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </motion.div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} offerDiscount={offerMap?.[product.id]} />
          ))}
        </div>
      </div>
    </section>
  );
}
