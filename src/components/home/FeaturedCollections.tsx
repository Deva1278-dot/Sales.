import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Collection } from "@/types";

export function FeaturedCollections({ collections }: { collections: Collection[] }) {
  return (
    <section className="section-padding bg-card/30">
      <div className="container-custom">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">Featured Collections</h2>
            <p className="mt-2 text-silver-muted">Curated wholesale collections for your store</p>
          </div>
          <Link href="/collections" className="text-sm text-gold hover:underline">View All</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.slice(0, 4).map((col) => (
            <Link key={col.id} href={`/collections/${col.slug}`} className="group gold-border overflow-hidden rounded-2xl hover-glow">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={col.image_url || ""} alt={col.name} fill sizes="25vw" quality={90} className="object-cover object-center transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="font-display font-semibold text-white group-hover:text-gold">{col.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowRight className="h-3 w-3" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
