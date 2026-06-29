import { Suspense } from "react";
import { Metadata } from "next";
import { getProducts } from "@/lib/data";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFiltersBar } from "@/components/products/ProductFilters";
import { parseFiltersFromSearchParams } from "@/lib/search-filters";

export const metadata: Metadata = { title: "Search Products", description: "Search Devadharshan wholesale sarees." };

interface PageProps { searchParams: Promise<Record<string, string | string[] | undefined>>; }

async function SearchResults({ searchParams }: PageProps) {
  const params = await searchParams;
  const filters = parseFiltersFromSearchParams(params);
  const products = await getProducts(filters);
  return (
    <>
      <p className="mb-6 text-sm text-silver-muted">{products.length} products found</p>
      <ProductGrid products={products} />
    </>
  );
}

export default async function SearchPage({ searchParams }: PageProps) {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-2 font-display text-3xl font-bold text-white sm:text-4xl">Search Products</h1>
        <p className="mb-8 text-silver-muted">Find sarees by name, colour, fabric, price or category</p>
        <Suspense fallback={<div className="mb-8 h-20 animate-pulse rounded-xl bg-card" />}>
          <ProductFiltersBar className="mb-8" />
        </Suspense>
        <Suspense fallback={<div className="grid grid-cols-4 gap-6">{Array.from({length:8}).map((_,i)=><div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-card"/>)}</div>}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
