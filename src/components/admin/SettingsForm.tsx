"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { WebsiteSettings } from "@/types";
import { DEFAULT_SETTINGS } from "@/lib/settings-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function SettingsForm() {
  const router = useRouter();
  const [settings, setSettings] = useState<WebsiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.json()).then(setSettings);
  }, []);

  const update = (key: keyof WebsiteSettings, value: string | boolean) => {
    setSettings((s) => ({ ...s, [key]: value }));
    setSaved(false);
  };

  const save = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error("Save failed");
      setSaved(true);
      router.refresh();
    } catch {
      alert("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  const fields: { key: keyof WebsiteSettings; label: string; type?: string; rows?: number }[] = [
    { key: "business_name", label: "Business Name" },
    { key: "tagline", label: "Tagline" },
    { key: "logo_url", label: "Logo URL" },
    { key: "phone", label: "Phone Number" },
    { key: "whatsapp", label: "WhatsApp Number" },
    { key: "email", label: "Email" },
    { key: "address", label: "Address", rows: 2 },
    { key: "google_map_embed", label: "Google Map Embed URL", rows: 2 },
    { key: "business_hours", label: "Business Hours" },
    { key: "instagram", label: "Instagram URL" },
    { key: "facebook", label: "Facebook URL" },
    { key: "youtube", label: "YouTube URL" },
    { key: "hero_banner_image", label: "Hero Banner Image URL" },
    { key: "hero_banner_title", label: "Hero Banner Title" },
    { key: "hero_banner_subtitle", label: "Hero Banner Subtitle" },
    { key: "popup_banner_image", label: "Popup Banner Image URL" },
    { key: "popup_banner_link", label: "Popup Banner Link" },
    { key: "footer_text", label: "Footer Text", rows: 2 },
    { key: "privacy_policy", label: "Privacy Policy", rows: 4 },
    { key: "terms", label: "Terms & Conditions", rows: 4 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(({ key, label, rows }) => (
          <div key={key} className={rows ? "sm:col-span-2" : ""}>
            <Label>{label}</Label>
            {rows ? (
              <Textarea value={String(settings[key] ?? "")} onChange={(e) => update(key, e.target.value)} rows={rows} className="mt-1" />
            ) : (
              <Input value={String(settings[key] ?? "")} onChange={(e) => update(key, e.target.value)} className="mt-1" />
            )}
          </div>
        ))}
        <div className="flex items-center gap-3 sm:col-span-2">
          <input type="checkbox" id="popup_active" checked={settings.popup_banner_active} onChange={(e) => update("popup_banner_active", e.target.checked)} className="h-4 w-4 accent-gold" />
          <Label htmlFor="popup_active">Enable Popup Banner</Label>
        </div>
      </div>

      <div className="glass-card gold-border p-6">
        <h3 className="mb-4 font-semibold text-white">Homepage Slider</h3>
        {settings.homepage_slider.map((slide, i) => (
          <div key={i} className="mb-4 grid gap-3 sm:grid-cols-3">
            <Input placeholder="Image URL" value={slide.image} onChange={(e) => {
              const slider = [...settings.homepage_slider];
              slider[i] = { ...slider[i], image: e.target.value };
              setSettings({ ...settings, homepage_slider: slider });
            }} />
            <Input placeholder="Title" value={slide.title} onChange={(e) => {
              const slider = [...settings.homepage_slider];
              slider[i] = { ...slider[i], title: e.target.value };
              setSettings({ ...settings, homepage_slider: slider });
            }} />
            <Input placeholder="Link" value={slide.link} onChange={(e) => {
              const slider = [...settings.homepage_slider];
              slider[i] = { ...slider[i], link: e.target.value };
              setSettings({ ...settings, homepage_slider: slider });
            }} />
          </div>
        ))}
        <Button variant="outline" size="sm" onClick={() => setSettings({ ...settings, homepage_slider: [...settings.homepage_slider, { image: "", title: "", link: "/" }] })}>
          Add Slide
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <Button onClick={save} disabled={loading}>{loading ? "Saving..." : "Save Settings"}</Button>
        {saved && <span className="text-sm text-emerald-400">Settings saved successfully</span>}
      </div>
    </div>
  );
}
