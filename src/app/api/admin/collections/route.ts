import { NextResponse } from "next/server";
import { getCollections } from "@/lib/data";
import { addCollection, updateCollection, deleteCollection } from "@/lib/collection-store";
import { Collection } from "@/types";

export async function GET() {
  const collections = await getCollections(false);
  return NextResponse.json(collections);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (url) {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data, error } = await supabase.from("collections").insert(body).select().single();
      if (error) throw new Error(error.message);
      return NextResponse.json(data, { status: 201 });
    }

    const col = addCollection(body);
    return NextResponse.json(col, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, ...data } = body as Collection;

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (url) {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data: updated, error } = await supabase.from("collections").update(data).eq("id", id).select().single();
      if (error) throw new Error(error.message);
      return NextResponse.json(updated);
    }

    const updated = updateCollection(id, data);
    if (!updated) throw new Error("Collection not found");
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (url) {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { error } = await supabase.from("collections").delete().eq("id", id);
      if (error) throw new Error(error.message);
      return NextResponse.json({ success: true });
    }

    if (!deleteCollection(id)) throw new Error("Collection not found");
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500 });
  }
}
