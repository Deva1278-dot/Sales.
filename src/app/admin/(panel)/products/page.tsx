import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil } from "lucide-react";
import { getAllProductsAdmin } from "@/lib/data";
import { formatPrice, formatCategory } from "@/lib/utils";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { ProductActions } from "@/components/admin/ProductActions";
import { Button } from "@/components/ui/button";

export default async function AdminProductsPage() {
  const products = await getAllProductsAdmin();

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-white">Products</h1>
        <Button asChild><Link href="/admin/products/new"><Plus className="h-4 w-4" /> Add Product</Link></Button>
      </div>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-black/50">
                <th className="px-4 py-3 text-left text-silver-muted">Product</th>
                <th className="px-4 py-3 text-left text-silver-muted">Category</th>
                <th className="px-4 py-3 text-left text-silver-muted">Price</th>
                <th className="px-4 py-3 text-left text-silver-muted">Stock</th>
                <th className="px-4 py-3 text-left text-silver-muted">MOQ</th>
                <th className="px-4 py-3 text-left text-silver-muted">Status</th>
                <th className="px-4 py-3 text-right text-silver-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className={`border-b border-white/5 ${!p.is_visible ? "opacity-50" : ""}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-8 overflow-hidden rounded"><Image src={p.images[0]} alt="" fill className="object-contain" sizes="32px" /></div>
                      <span className="font-medium text-white">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-silver-muted">{formatCategory(p.category)}</td>
                  <td className="px-4 py-3">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">{p.moq}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${p.is_visible ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                      {p.is_visible ? "Visible" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end items-center gap-2">
                      <ProductActions productId={p.id} isVisible={p.is_visible} slug={p.slug} />
                      <Link href={`/admin/products/${p.id}/edit`} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 hover:border-gold/30"><Pencil className="h-4 w-4" /></Link>
                      <DeleteProductButton productId={p.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
