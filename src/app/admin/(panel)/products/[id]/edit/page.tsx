import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/data";
import { ProductForm } from "@/components/admin/ProductForm";

interface PageProps { params: Promise<{ id: string }>; }

export default async function EditProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div>
      <Link href="/admin/products" className="text-sm text-gold hover:underline">← Back</Link>
      <h1 className="mt-2 mb-8 font-display text-2xl font-bold text-white">Edit Product</h1>
      <ProductForm mode="edit" initialData={{
        id: product.id,
        name: product.name,
        slug: product.slug,
        category: product.category,
        price: product.price,
        fabric: product.fabric,
        description: product.description || "",
        stock: product.stock,
        moq: product.moq,
        dispatch_days: product.dispatch_days,
        images: product.images,
        video: product.video,
        colors: product.colors,
        length: product.length || "6.3 meters",
        blouse_included: product.blouse_included,
        is_new_arrival: product.is_new_arrival,
        is_trending: product.is_trending,
        is_featured: product.is_featured,
      }} />
    </div>
  );
}
