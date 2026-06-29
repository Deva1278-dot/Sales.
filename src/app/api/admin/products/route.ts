import { NextResponse } from "next/server";
import { adminCreateProduct } from "@/lib/admin-api";
import { Product } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const product = await adminCreateProduct(body as Omit<Product, "id" | "created_at" | "updated_at">);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create product" },
      { status: 500 }
    );
  }
}
