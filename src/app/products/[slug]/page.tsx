import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/data";
import { ImageGallery } from "@/components/products/ImageGallery";
import { ProductDetails } from "@/components/products/ProductDetails";
import { ProductGrid } from "@/components/products/ProductGrid";
import { TrackRecentlyViewed } from "@/components/products/TrackRecentlyViewed";
import { ProductJsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description || `${product.name} — Devadharshan wholesale saree`,
    openGraph: { images: product.images[0] ? [product.images[0]] : [] },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const productUrl = `${SITE_URL}/products/${product.slug}`;

  return (
    <div className="section-padding">
      <ProductJsonLd name={product.name} description={product.description || product.name} price={product.price} image={product.images[0]} slug={product.slug} />
      <TrackRecentlyViewed productId={product.id} />
      <div className="container-custom">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ImageGallery images={product.images} productName={product.name} video={product.video} />
          <ProductDetails product={product} productUrl={productUrl} />
        </div>
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-8 font-display text-2xl font-bold text-white">Related Products</h2>
            <ProductGrid products={related} />
          </div>
        )}
      </div>
    </div>
  );
}
