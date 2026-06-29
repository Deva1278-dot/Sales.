import { Metadata } from "next";
import { getOffers, getProducts } from "@/lib/data";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Tag, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Offers", description: "Devadharshan wholesale offers and discounts." };

export default async function OffersPage() {
  const [offers, allProducts] = await Promise.all([getOffers(), getProducts()]);
  const offerMap: Record<string, number> = {};
  offers.forEach((o) => o.product_ids.forEach((id: string) => { offerMap[id] = o.discount_percent; }));
  const offerProducts = allProducts.filter((p) => offers.some((o) => o.product_ids.includes(p.id)));

  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-2 font-display text-3xl font-bold text-white sm:text-4xl">Wholesale Offers</h1>
        <p className="mb-10 text-silver-muted">Exclusive discounts for our retail partners</p>
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          {offers.map((offer) => (
            <div key={offer.id} className="glass-card gold-border p-6 hover-glow">
              <div className="mb-3 flex items-center gap-2">
                {offer.banner_type === "festival" ? <Sparkles className="h-5 w-5 text-gold" /> : <Tag className="h-5 w-5 text-emerald-400" />}
                <Badge variant="offer">{offer.discount_percent}% OFF</Badge>
                <Badge variant="outline">{offer.banner_type}</Badge>
              </div>
              <h2 className="text-xl font-semibold text-white">{offer.title}</h2>
              <p className="mt-2 text-sm text-silver-muted">{offer.description}</p>
            </div>
          ))}
        </div>
        <h2 className="mb-6 font-display text-2xl font-bold text-white">Products on Offer</h2>
        <ProductGrid products={offerProducts} offerMap={offerMap} />
      </div>
    </div>
  );
}
