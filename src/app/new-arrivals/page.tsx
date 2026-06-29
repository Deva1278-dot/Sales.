import { Metadata } from "next";
import { getNewArrivals } from "@/lib/data";
import { ProductGrid } from "@/components/products/ProductGrid";

export const metadata: Metadata = { title: "New Arrivals", description: "Latest Devadharshan wholesale saree arrivals." };

export default async function NewArrivalsPage() {
  const products = await getNewArrivals();
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-2 font-display text-3xl font-bold text-white sm:text-4xl">New Arrivals</h1>
        <p className="mb-10 text-silver-muted">Latest additions to our wholesale catalogue</p>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
