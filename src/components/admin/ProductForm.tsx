"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { ZodError } from "zod";
import { productSchema, ProductFormValues, slugify } from "@/lib/schemas";
import { CATEGORIES, COLORS, FABRICS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface ProductFormProps {
  initialData?: Partial<ProductFormValues> & { id?: string };
  mode: "create" | "edit";
}

export function ProductForm({ initialData, mode }: ProductFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");

  const { register, handleSubmit, watch, setValue, formState: { isSubmitting } } = useForm<ProductFormValues>({
    defaultValues: {
      name: "",
      slug: "",
      category: "soft-silk",
      price: 0,
      fabric: "Soft Silk",
      description: "",
      stock: 0,
      moq: 5,
      dispatch_days: 2,
      images: [],
      video: null,
      colors: [],
      length: "6.3 meters",
      blouse_included: false,
      is_new_arrival: false,
      is_trending: false,
      is_featured: false,
      ...initialData,
    },
  });

  const selectedColors = watch("colors");

  const onSubmit = async (data: ProductFormValues) => {
    setError("");
    const imageUrls = (document.getElementById("product-images") as HTMLTextAreaElement)?.value
      .split("\n").map((s) => s.trim()).filter(Boolean) || [];

    const url = mode === "create" ? "/api/admin/products" : `/api/admin/products/${initialData?.id}`;
    const method = mode === "create" ? "POST" : "PUT";

    try {
      const payload = productSchema.parse({
        ...data,
        images: imageUrls,
        video: data.video?.trim() ? data.video.trim() : null,
      });
      if (payload.video && !payload.video.startsWith("http")) {
        throw new Error("Video must be a valid URL");
      }
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || "Failed"); }
      router.push("/admin/products");
      router.refresh();
    } catch (e) {
      if (e instanceof ZodError) {
        setError(e.issues[0]?.message || "Validation failed");
      } else {
        setError(e instanceof Error ? e.message : "Something went wrong");
      }
    }
  };

  const toggleColor = (color: string) => {
    const current = selectedColors || [];
    setValue("colors", current.includes(color) ? current.filter((c) => c !== color) : [...current, color]);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label>Name</Label>
          <Input {...register("name", { required: "Name is required" })} onChange={(e) => { register("name").onChange(e); if (mode === "create") setValue("slug", slugify(e.target.value)); }} />
        </div>
        <div className="sm:col-span-2">
          <Label>Slug</Label>
          <Input {...register("slug", { required: "Slug is required" })} />
        </div>
        <div>
          <Label>Category</Label>
          <select {...register("category")} className="h-11 w-full rounded-xl border border-white/10 bg-card px-3 text-sm text-white">
            {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <Label>Fabric</Label>
          <select {...register("fabric")} className="h-11 w-full rounded-xl border border-white/10 bg-card px-3 text-sm text-white">
            {FABRICS.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <Label>Price (₹)</Label>
          <Input type="number" {...register("price", { valueAsNumber: true, required: true, min: 1 })} />
        </div>
        <div>
          <Label>Stock</Label>
          <Input type="number" {...register("stock", { valueAsNumber: true })} />
        </div>
        <div>
          <Label>MOQ</Label>
          <Input type="number" {...register("moq", { valueAsNumber: true })} />
        </div>
        <div>
          <Label>Dispatch Days</Label>
          <Input type="number" {...register("dispatch_days", { valueAsNumber: true })} />
        </div>
        <div>
          <Label>Length</Label>
          <Input {...register("length")} />
        </div>
      </div>

      <div>
        <Label>Description</Label>
        <Textarea {...register("description")} rows={4} />
      </div>

      <div>
        <Label>Colours</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button key={c} type="button" onClick={() => toggleColor(c)} className={`rounded-lg border px-3 py-1.5 text-sm ${selectedColors?.includes(c) ? "border-gold bg-gold/10 text-gold" : "border-white/10"}`}>{c}</button>
          ))}
        </div>
      </div>

      <div>
        <Label>Image URLs (one per line)</Label>
        <Textarea
          id="product-images"
          defaultValue={Array.isArray(initialData?.images) ? initialData.images.join("\n") : ""}
          rows={4}
          className="font-mono text-xs"
        />
      </div>

      <div>
        <Label>Video URL</Label>
        <Input {...register("video")} placeholder="https://..." />
      </div>

      <div className="flex flex-wrap gap-4">
        {(["blouse_included", "is_new_arrival", "is_trending", "is_featured"] as const).map((key) => (
          <label key={key} className="flex items-center gap-2 text-sm text-silver">
            <input type="checkbox" {...register(key)} className="rounded" />
            {key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </label>
        ))}
      </div>

      {error && <p className="rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-400">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : mode === "create" ? "Add Product" : "Save"}</Button>
        <Button variant="outline" asChild><Link href="/admin/products">Cancel</Link></Button>
      </div>
    </form>
  );
}
