"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ChevronUp, ChevronDown, Pencil } from "lucide-react";
import { Category } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CategoriesManager() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "", image_url: "" });
  const [loading, setLoading] = useState(false);

  const load = () => fetch("/api/admin/categories").then((r) => r.json()).then(setCategories);

  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editing.id, ...form }),
      });
      if (!res.ok) throw new Error("Save failed");
      setEditing(null);
      await load();
      router.refresh();
    } catch {
      alert("Failed to save category");
    } finally {
      setLoading(false);
    }
  };

  const toggleVisibility = async (cat: Category) => {
    await fetch("/api/admin/categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: cat.id, is_visible: !cat.is_visible }),
    });
    await load();
    router.refresh();
  };

  const move = async (index: number, dir: "up" | "down") => {
    const sorted = [...categories].sort((a, b) => a.sort_order - b.sort_order);
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= sorted.length) return;
    const ids = sorted.map((c) => c.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reorder", orderedIds: ids }),
    });
    await load();
    router.refresh();
  };

  const sorted = [...categories].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div className="space-y-6">
      {editing && (
        <div className="glass-card gold-border p-6">
          <h2 className="mb-4 font-semibold text-white">Edit Category — {editing.name}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" /></div>
            <div><Label>Slug</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1" disabled /></div>
            <div className="sm:col-span-2"><Label>Description</Label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1" /></div>
            <div className="sm:col-span-2"><Label>Image URL</Label><Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="mt-1" /></div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={save} disabled={loading}>Update Category</Button>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((cat, i) => (
          <div key={cat.id} className="glass-card gold-border p-5">
            {cat.image_url && (
              <div className="relative mb-3 h-32 w-full overflow-hidden rounded-lg">
                <Image src={cat.image_url} alt="" fill className="object-cover" sizes="300px" />
              </div>
            )}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-white">{cat.name}</h3>
                <p className="mt-1 text-sm text-silver-muted">{cat.description}</p>
                <p className="mt-2 text-xs text-gold">Order: {cat.sort_order}</p>
              </div>
              {!cat.is_visible && <span className="rounded bg-amber-500/20 px-2 py-0.5 text-xs text-amber-400">Hidden</span>}
            </div>
            <div className="mt-4 flex items-center gap-1">
              <button type="button" onClick={() => move(i, "up")} className="rounded p-1.5 hover:bg-white/5"><ChevronUp className="h-4 w-4" /></button>
              <button type="button" onClick={() => move(i, "down")} className="rounded p-1.5 hover:bg-white/5"><ChevronDown className="h-4 w-4" /></button>
              <button type="button" onClick={() => toggleVisibility(cat)} className="rounded p-1.5 hover:bg-white/5">
                {cat.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-amber-400" />}
              </button>
              <button type="button" onClick={() => { setEditing(cat); setForm({ name: cat.name, slug: cat.slug, description: cat.description || "", image_url: cat.image_url || "" }); }} className="rounded p-1.5 hover:bg-white/5"><Pencil className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
