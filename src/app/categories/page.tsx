import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = { title: "Categories", description: "Browse Devadharshan wholesale saree categories." };

export default function CategoriesPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-2 font-display text-3xl font-bold text-white sm:text-4xl">All Categories</h1>
        <p className="mb-10 text-silver-muted">Explore our complete wholesale catalogue</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat.slug} href={`/categories/${cat.slug}`} className="group glass-card gold-border overflow-hidden hover-glow">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={cat.image} alt={cat.name} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h2 className="font-display text-xl font-semibold text-white group-hover:text-gold">{cat.name}</h2>
                <p className="mt-2 text-sm text-silver-muted">{cat.description}</p>
                <span className="mt-4 flex items-center gap-1 text-sm font-medium text-gold">View Products <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
