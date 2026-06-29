"use client";

import Image from "next/image";
import { useUserStore } from "@/store/user-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AccountProfilePage() {
  const { profile, updateProfile } = useUserStore();

  return (
    <div className="glass-card gold-border p-6 sm:p-8">
      <h2 className="mb-6 font-display text-xl font-semibold text-white">Customer Profile</h2>
      <div className="mb-6 flex items-center gap-4">
        <div className="relative h-20 w-20 overflow-hidden rounded-full bg-gold/10">
          {profile.photo ? (
            <Image src={profile.photo} alt="" fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-gold">
              {profile.name?.[0]?.toUpperCase() || "?"}
            </div>
          )}
        </div>
        <div>
          <Label>Profile Photo URL</Label>
          <Input value={profile.photo || ""} onChange={(e) => updateProfile({ photo: e.target.value || null })} placeholder="https://..." className="mt-1" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label>Name</Label><Input value={profile.name} onChange={(e) => updateProfile({ name: e.target.value })} className="mt-1" /></div>
        <div><Label>Phone</Label><Input value={profile.phone} onChange={(e) => updateProfile({ phone: e.target.value })} className="mt-1" /></div>
        <div className="sm:col-span-2"><Label>Email</Label><Input type="email" value={profile.email} onChange={(e) => updateProfile({ email: e.target.value })} className="mt-1" /></div>
      </div>
      <Button className="mt-6" onClick={() => alert("Profile saved")}>Save Profile</Button>
    </div>
  );
}
