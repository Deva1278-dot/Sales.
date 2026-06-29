"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Eye, EyeOff, ChevronUp, ChevronDown } from "lucide-react";
import { Collection } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CollectionsManager() {
  const router = useRouter();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [editing, setEditing] = useState<Collection | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "", image_url: "", banner_url: "" });
  const [loading, setLoading] = useState(false);

  const load = () => fetch("/api/admin/collections").then((r) => r.json()).then(setCollections);

  useEffect(() => { load(); }, []);

  const resetForm = () => {
    setEditing(null);
    setForm({ name: "", slug: "", description: "", image_url: "", banner_url: "" });
  };

  const save = async () => {
    setLoading(true);
    try {
      const slug = form.slug || form.name.toLowerCase().replace(/\s+/g, "-");
      const body = editing
        ? { id: editing.id, ...form, slug }
        : { ...form, slug, product_ids: [], sort_order: collections.length + 1, is_visible: true };

      const res = await fetch("/api/admin/collections", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Save failed");
      resetForm();
      await load();
      router.refresh();
    } catch {
      alert("Failed to save collection");
    } finally {
      setLoading(false);
    }
  };

  const toggleVisibility = async (col: Collection) => {
    await fetch("/api/admin/collections", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: col.id, is_visible: !col.is_visible }),
    });
    await load();
    router.refresh();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this collection?")) return;
    await fetch("/api/admin/collections", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    await load();
    router.refresh();
  };

  const move = async (index: number, dir: "up" | "down") => {
    const sorted = [...collections].sort((a, b) => a.sort_order - b.sort_order);
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= sorted.length) return;
    const a = sorted[index];
    const b = sorted[target];
    await Promise.all([
      fetch("/api/admin/collections", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: a.id, sort_order: b.sort_order }) }),
      fetch("/api/admin/collections", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: b.id, sort_order: a.sort_order }) }),
    ]);
    await load();
    router.refresh();
  };

  const sorted = [...collections].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div className="space-y-8">
      <div className="glass-card gold-border p-6">
        <h2 className="mb-4 font-semibold text-white">{editing ? "Edit Collection" : "Add Collection"}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" /></div>
          <div><Label>Slug</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" className="mt-1" /></div>
          <div className="sm:col-span-2"><Label>Description</Label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1" /></div>
          <div><Label>Image URL</Label><Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="mt-1" /></div>
          <div><Label>Banner URL</Label><Input value={form.banner_url} onChange={(e) => setForm({ ...form, banner_url: e.target.value })} className="mt-1" /></div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button onClick={save} disabled={loading || !form.name}>{editing ? "Update" : "Add Collection"}</Button>
          {editing && <Button variant="outline" onClick={resetForm}>Cancel</Button>}
        </div>
      </div>

      <div className="space-y-3">
        {sorted.map((col, i) => (
          <div key={col.id} className="glass-card flex items-center gap-4 p-4">
            {col.image_url && (
              <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg">
                <Image src={col.image_url} alt="" fill className="object-cover" sizes="80px" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white">{col.name}</p>
              <p className="text-sm text-silver-muted truncate">{col.description}</p>
              <p className="text-xs text-gold">Order: {col.sort_order} · {col.product_ids.length} products</p>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => move(i, "up")} className="rounded p-1 hover:bg-white/5"><ChevronUp className="h-4 w-4" /></button>
              <button type="button" onClick={() => move(i, "down")} className="rounded p-1 hover:bg-white/5"><ChevronDown className="h-4 w-4" /></button>
              <button type="button" onClick={() => toggleVisibility(col)} className="rounded p-2 hover:bg-white/5" title={col.is_visible ? "Hide" : "Show"}>
                {col.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-amber-400" />}
              </button>
              <button type="button" onClick={() => { setEditing(col); setForm({ name: col.name, slug: col.slug, description: col.description || "", image_url: col.image_url || "", banner_url: col.banner_url || "" }); }} className="rounded p-2 hover:bg-white/5"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(col.id)} className="rounded p-2 text-red-400 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
