import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollectionBySlug, getProducts } from "@/lib/data";
import { ProductGrid } from "@/components/products/ProductGrid";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection) return { title: "Collection Not Found" };
  return { title: collection.name, description: collection.description || undefined };
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection || !collection.is_visible) notFound();

  const allProducts = await getProducts();
  const products = allProducts.filter((p) => collection.product_ids.includes(p.id));

  return (
    <div>
      {collection.banner_url && (
        <div className="relative h-48 sm:h-64 lg:h-80 w-full">
          <Image src={collection.banner_url} alt={collection.name} fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="container-custom">
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{collection.name}</h1>
              {collection.description && <p className="mt-2 max-w-2xl text-silver-muted">{collection.description}</p>}
            </div>
          </div>
        </div>
      )}

      <div className="section-padding">
        <div className="container-custom">
          {!collection.banner_url && (
            <div className="mb-10">
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{collection.name}</h1>
              {collection.description && <p className="mt-2 text-silver-muted">{collection.description}</p>}
            </div>
          )}
          <p className="mb-6 text-sm text-silver-muted">{products.length} products in this collection</p>
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <p className="text-silver-muted">Products coming soon. <Link href="/collections" className="text-gold hover:underline">Browse all collections</Link></p>
          )}
        </div>
      </div>
    </div>
  );
}
