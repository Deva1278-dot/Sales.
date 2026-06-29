"use client";

import { useState } from "react";
import { useUserStore } from "@/store/user-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export default function AccountAddressesPage() {
  const { addresses, addAddress, removeAddress } = useUserStore();
  const [form, setForm] = useState({ label: "Shop", name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "" });

  const save = () => {
    if (!form.name || !form.line1 || !form.city) return;
    addAddress({ ...form, isDefault: addresses.length === 0 });
    setForm({ label: "Shop", name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "" });
  };

  return (
    <div className="space-y-6">
      <div className="glass-card gold-border p-6">
        <h2 className="mb-4 font-display text-xl font-semibold text-white">Add Address</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label>Label</Label><Input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="mt-1" /></div>
          <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" /></div>
          <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1" /></div>
          <div><Label>Pincode</Label><Input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} className="mt-1" /></div>
          <div className="sm:col-span-2"><Label>Address Line 1</Label><Input value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} className="mt-1" /></div>
          <div className="sm:col-span-2"><Label>Address Line 2</Label><Input value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} className="mt-1" /></div>
          <div><Label>City</Label><Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="mt-1" /></div>
          <div><Label>State</Label><Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="mt-1" /></div>
        </div>
        <Button className="mt-4" onClick={save}>Save Address</Button>
      </div>

      <div className="space-y-3">
        {addresses.length === 0 ? (
          <p className="text-silver-muted">No saved addresses yet.</p>
        ) : addresses.map((addr) => (
          <div key={addr.id} className="glass-card flex items-start justify-between p-5">
            <div>
              <p className="font-medium text-white">{addr.label} — {addr.name}</p>
              <p className="mt-1 text-sm text-silver-muted">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}</p>
              <p className="text-sm text-silver-muted">{addr.city}, {addr.state} — {addr.pincode}</p>
              <p className="text-sm text-gold">{addr.phone}</p>
            </div>
            <button type="button" onClick={() => removeAddress(addr.id)} className="text-red-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
