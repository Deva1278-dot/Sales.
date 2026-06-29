import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";
import { getProducts } from "@/lib/data";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CategorySlug } from "@/types";
import { formatCategory } from "@/lib/utils";

interface PageProps { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  return { title: cat?.name || "Category", description: cat?.description };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const products = await getProducts({ category: slug as CategorySlug });

  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-2 font-display text-3xl font-bold text-white sm:text-4xl">{formatCategory(slug)}</h1>
        <p className="text-silver-muted">{cat.description}</p>
        <p className="mt-1 mb-10 text-sm text-silver-muted">{products.length} products</p>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
