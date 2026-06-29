import { getReviews } from "@/lib/data";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function AdminReviewsPage() {
  const reviews = await getReviews();

  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold text-white">Reviews</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((r) => (
          <div key={r.id} className="glass-card p-6">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex gap-1">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}</div>
              {r.featured && <Badge variant="new">Featured</Badge>}
            </div>
            <p className="mb-3 text-sm text-silver-muted italic">&ldquo;{r.text}&rdquo;</p>
            <p className="font-medium text-white">{r.name}</p>
            <p className="text-sm text-silver-muted">{r.shop_name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
