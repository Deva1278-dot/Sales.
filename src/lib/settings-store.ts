import { WebsiteSettings } from "@/types";

export const DEFAULT_SETTINGS: WebsiteSettings = {
  business_name: "DEVA DHARSHAN",
  tagline: "Lower Price. Higher Profit.",
  logo_url: "/logo.png",
  phone: "+91 9791428068",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919791428068",
  email: "",
  address: "DevaDharshan whole sale saree",
  google_map_embed:
    "https://maps.app.goo.gl/NHy9eYS55y233C7F9?g_st=aw",
  business_hours: "Mon – Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM",
  instagram: "https://instagram.com/devadharshan",
  facebook: "https://facebook.com/devadharshan",
  youtube: "https://youtube.com/@devadharshan",
  privacy_policy:
    "Devadharshan respects your privacy. Information shared via WhatsApp or contact forms is used solely for order processing.",
  terms:
    "By using Devadharshan, you agree to wholesale terms. All prices subject to availability and MOQ.",
  footer_text: "Premium B2B wholesale saree platform. Lower prices, higher profits.",
  hero_banner_image:
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&q=90",
  hero_banner_title: "DEVA DHARSHAN",
  hero_banner_subtitle: "Lower Price. Higher Profit.",
  popup_banner_active: false,
  popup_banner_image: "",
  popup_banner_link: "/offers",
  homepage_slider: [
    {
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1920&q=90",
      title: "Wedding Collection",
      link: "/categories/wedding",
    },
    {
      image: "https://images.unsplash.com/photo-1617629637577-ff1b9d0c1f1e?w=1920&q=90",
      title: "Festival Special",
      link: "/categories/festival",
    },
  ],
  updated_at: new Date().toISOString(),
};

let settingsStore: WebsiteSettings = { ...DEFAULT_SETTINGS };

export function getSettingsStore(): WebsiteSettings {
  return settingsStore;
}

export function updateSettingsStore(data: Partial<WebsiteSettings>): WebsiteSettings {
  settingsStore = {
    ...settingsStore,
    ...data,
    updated_at: new Date().toISOString(),
  };
  return settingsStore;
}
