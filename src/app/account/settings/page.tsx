"use client";

import { useUserStore } from "@/store/user-store";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AccountSettingsPage() {
  const router = useRouter();
  const { profile, updateProfile, logout } = useUserStore();

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete your account? This cannot be undone.")) {
      logout();
      router.push("/");
    }
  };

  return (
    <div className="space-y-6">
      {[
        { title: "Profile", fields: [
          { key: "name" as const, label: "Name" },
          { key: "phone" as const, label: "Phone" },
          { key: "email" as const, label: "Email", type: "email" },
        ]},
      ].map((section) => (
        <div key={section.title} className="glass-card gold-border p-6">
          <h2 className="mb-4 font-display text-lg font-semibold text-white">{section.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {section.fields.map((f) => (
              <div key={f.key}>
                <Label>{f.label}</Label>
                <Input type={f.type || "text"} value={profile[f.key]} onChange={(e) => updateProfile({ [f.key]: e.target.value })} className="mt-1" />
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="glass-card gold-border p-6">
        <h2 className="mb-4 font-display text-lg font-semibold text-white">Preferences</h2>
        <div className="space-y-4">
          <div>
            <Label>Language</Label>
            <select value={profile.language} onChange={(e) => updateProfile({ language: e.target.value })} className="mt-1 w-full rounded-lg border border-white/10 bg-black px-3 py-2 text-sm text-white">
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="ta">Tamil</option>
              <option value="te">Telugu</option>
            </select>
          </div>
          <label className="flex items-center gap-3">
            <input type="checkbox" checked={profile.notifications} onChange={(e) => updateProfile({ notifications: e.target.checked })} className="h-4 w-4 accent-gold" />
            <span className="text-sm text-silver-muted">Enable notifications</span>
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" checked={profile.dark_mode} onChange={(e) => updateProfile({ dark_mode: e.target.checked })} className="h-4 w-4 accent-gold" />
            <span className="text-sm text-silver-muted">Dark mode</span>
          </label>
        </div>
      </div>

      <div className="glass-card gold-border p-6">
        <h2 className="mb-4 font-display text-lg font-semibold text-white">Security</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label>Current Password</Label><Input type="password" placeholder="••••••••" className="mt-1" /></div>
          <div><Label>New Password</Label><Input type="password" placeholder="••••••••" className="mt-1" /></div>
        </div>
        <Button className="mt-4" variant="outline">Update Password</Button>
      </div>

      <div className="glass-card border border-red-500/20 p-6">
        <h2 className="mb-2 font-display text-lg font-semibold text-red-400">Delete Account</h2>
        <p className="mb-4 text-sm text-silver-muted">Permanently remove your account and all saved data.</p>
        <Button variant="destructive" onClick={handleDelete}>Delete Account</Button>
      </div>
    </div>
  );
}
