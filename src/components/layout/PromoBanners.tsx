import { getActiveBanners } from "@/lib/data";
import { PromoBannerClient } from "./PromoBannerClient";

export async function PromoBanners() {
  const banners = await getActiveBanners();
  if (banners.length === 0) return null;
  return <PromoBannerClient banners={banners} />;
}
