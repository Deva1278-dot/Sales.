import { getOffers } from "@/lib/data";
import { Tag, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function AdminOffersPage() {
  const offers = await getOffers();

  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold text-white">Manage Offers</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {offers.map((offer) => (
          <div key={offer.id} className="glass-card gold-border p-6">
            <div className="mb-3 flex items-center gap-2">
              {offer.banner_type === "festival" ? (
                <Sparkles className="h-5 w-5 text-gold" />
              ) : (
                <Tag className="h-5 w-5 text-emerald-400" />
              )}
              <Badge variant="offer">{offer.discount_percent}% OFF</Badge>
              {offer.active && <Badge variant="new">Active</Badge>}
            </div>
            <h2 className="mb-2 text-lg font-semibold text-white">{offer.title}</h2>
            <p className="mb-4 text-sm text-silver-muted">{offer.description}</p>
            <p className="text-xs text-silver-muted">
              {offer.product_ids.length} products · Valid until {new Date(offer.ends_at).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-silver-muted">
        Manage offers via Supabase dashboard or the offers table.
      </p>
    </div>
  );
}
