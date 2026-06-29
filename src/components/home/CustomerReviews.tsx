import { Star } from "lucide-react";
import { getReviews } from "@/lib/data";

export async function CustomerReviews() {
  const reviews = await getReviews(true);

  return (
    <section className="section-padding bg-card/50">
      <div className="container-custom">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Customer Reviews</h2>
          <p className="mt-3 text-silver-muted">Trusted by retailers across India</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.id} className="glass-card p-6 hover-glow">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mb-4 text-sm leading-relaxed text-silver italic">&ldquo;{review.text}&rdquo;</p>
              <div>
                <p className="font-semibold text-white">{review.name}</p>
                <p className="text-sm text-silver-muted">{review.shop_name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
