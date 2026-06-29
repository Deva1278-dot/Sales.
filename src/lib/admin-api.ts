import { createClient } from "@/lib/supabase/server";
import { Product } from "@/types";
import {
  getProductsStore,
  addProductToStore,
  updateProductInStore,
  deleteProductFromStore,
} from "@/lib/product-store";

function hasSupabase() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function adminCreateProduct(
  data: Omit<Product, "id" | "created_at" | "updated_at">
): Promise<Product> {
  if (hasSupabase()) {
    const supabase = await createClient();
    const { data: product, error } = await supabase
      .from("products")
      .insert(data)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return product as Product;
  }
  return addProductToStore(data);
}

export async function adminUpdateProduct(
  id: string,
  data: Partial<Product>
): Promise<Product> {
  if (hasSupabase()) {
    const supabase = await createClient();
    const { data: product, error } = await supabase
      .from("products")
      .update(data)
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return product as Product;
  }
  const updated = updateProductInStore(id, data);
  if (!updated) throw new Error("Product not found");
  return updated;
}

export async function adminDeleteProduct(id: string): Promise<void> {
  if (hasSupabase()) {
    const supabase = await createClient();
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const deleted = deleteProductFromStore(id);
  if (!deleted) throw new Error("Product not found");
}

export async function adminGetAllProducts(): Promise<Product[]> {
  if (hasSupabase()) {
    const supabase = await createClient();
    const { data, error } = await supabase.from("products").select("*");
    if (error) throw new Error(error.message);
    return (data as Product[]) || [];
  }
  return getProductsStore();
}
