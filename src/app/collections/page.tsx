import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCollections } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Collections",
  description: "Browse Devadharshan wholesale saree collections for retailers.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="mb-10">
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Our Collections</h1>
          <p className="mt-2 text-silver-muted">Premium wholesale saree collections for retail partners</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((col) => (
            <Link key={col.id} href={`/collections/${col.slug}`} className="group glass-card gold-border overflow-hidden transition-transform hover:-translate-y-1">
              {col.image_url && (
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={col.image_url} alt={col.name} fill className="object-cover transition-transform group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
              )}
              <div className="p-6">
                <h2 className="font-display text-xl font-semibold text-white group-hover:text-gold">{col.name}</h2>
                {col.description && <p className="mt-2 text-sm text-silver-muted line-clamp-2">{col.description}</p>}
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-gold">
                  View Collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
