import Link from "next/link";
import { ProductForm } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <div className="mb-8">
        <Link href="/admin/products" className="text-sm text-royal-600 hover:underline">
          ← Back to Products
        </Link>
        <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-bold text-silver-900 dark:text-white">
          Add Product
        </h1>
      </div>
      <ProductForm mode="create" />
    </div>
  );
}
