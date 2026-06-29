import { NextResponse } from "next/server";
import { getCategories } from "@/lib/data";
import { updateCategory, reorderCategories, getCategoriesStore } from "@/lib/category-store";
import { Category } from "@/types";

export async function GET() {
  const categories = await getCategories(false);
  return NextResponse.json(categories);
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, ...data } = body as Category;

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (url) {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data: updated, error } = await supabase.from("categories").update(data).eq("id", id).select().single();
      if (error) throw new Error(error.message);
      return NextResponse.json(updated);
    }

    const updated = updateCategory(id, data);
    if (!updated) throw new Error("Category not found");
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.action === "reorder") {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      if (url) {
        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();
        for (let i = 0; i < body.orderedIds.length; i++) {
          await supabase.from("categories").update({ sort_order: i + 1 }).eq("id", body.orderedIds[i]);
        }
        const { data } = await supabase.from("categories").select("*").order("sort_order");
        return NextResponse.json(data);
      }

      reorderCategories(body.orderedIds);
      return NextResponse.json(getCategoriesStore());
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
