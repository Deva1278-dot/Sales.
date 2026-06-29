import { NextResponse } from "next/server";
import { duplicateProductInStore, getProductFromStore } from "@/lib/product-store";
import { adminUpdateProduct } from "@/lib/admin-api";

export async function POST(request: Request) {
  try {
    const { action, id, data } = await request.json();

    switch (action) {
      case "duplicate": {
        const copy = duplicateProductInStore(id);
        if (!copy) throw new Error("Product not found");
        return NextResponse.json(copy);
      }
      case "toggle-visibility": {
        const product = await adminUpdateProduct(id, { is_visible: data.visible });
        return NextResponse.json(product);
      }
      case "generate-qr": {
        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
        const product = getProductFromStore(id);
        if (!product) throw new Error("Product not found");
        return NextResponse.json({ qr_url: `${siteUrl}/products/${product.slug}` });
      }
      default:
        throw new Error("Unknown action");
    }
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Action failed" },
      { status: 500 }
    );
  }
}
