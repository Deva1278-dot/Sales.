"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { WebsiteSettings } from "@/types";
import { DEFAULT_SETTINGS } from "@/lib/settings-store";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { getCategories } from "@/lib/data-client";

export function Footer() {
  const [settings, setSettings] = useState<WebsiteSettings>(DEFAULT_SETTINGS);
  const [categories, setCategories] = useState<{ slug: string; name: string }[]>([]);

  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then(setSettings);
    getCategories().then((cats) => setCategories(cats.map((c) => ({ slug: c.slug, name: c.name }))));
  }, []);

  return (
    <footer className="border-t border-gold/20 bg-black">
      <div className="container-custom section-padding !py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image src={settings.logo_url} alt={settings.business_name} width={44} height={44} unoptimized className="h-10 w-auto object-contain" />
              <div>
                <p className="font-display text-lg font-bold text-gold">{settings.business_name}</p>
                <p className="text-xs text-silver-muted">{settings.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-silver-muted">{settings.footer_text}</p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-gold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-silver-muted">
              {["/about", "/collections", "/new-arrivals", "/offers", "/contact", "/privacy", "/terms"].map((href) => (
                <li key={href}><Link href={href} className="hover:text-gold capitalize">{href.replace("/", "").replace("-", " ") || "home"}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-gold">Categories</h3>
            <ul className="space-y-2 text-sm text-silver-muted">
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/categories/${c.slug}`} className="hover:text-gold">{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-gold">Connect</h3>
            <p className="mb-2 text-sm text-silver-muted">{settings.phone}</p>
            <p className="mb-4 text-sm text-silver-muted">{settings.address}</p>
            <div className="flex gap-3">
              <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366] text-white"><MessageCircle className="h-5 w-5" /></a>
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white"><Instagram className="h-5 w-5" /></a>
              <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1877F2] text-white"><Facebook className="h-5 w-5" /></a>
              <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-gold/10 pt-6 text-center text-sm text-silver-muted">
          © {new Date().getFullYear()} {settings.business_name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
