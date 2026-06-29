import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { HorizontalProductSection } from "@/components/home/HorizontalProductSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { ContactSection } from "@/components/home/ContactSection";
import { RecentlyViewedSection } from "@/components/home/RecentlyViewedSection";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import {
  getSettings, getCollections, getNewArrivals, getTrendingProducts,
  getPremiumProducts, getProductsByCategory, getProducts,
} from "@/lib/data";

export default async function HomePage() {
  const settings = await getSettings();
  const [collections, newArrivals, trending, premium, festival, wedding, recent] = await Promise.all([
    getCollections(),
    getNewArrivals(),
    getTrendingProducts(),
    getPremiumProducts(),
    getProductsByCategory("festival"),
    getProductsByCategory("wedding"),
    getProducts({ sort: "newest" }),
  ]);

  const festivalCol = collections.find((c) => c.slug === "festival-fiesta");
  const weddingCol = collections.find((c) => c.slug === "wedding-elegance");

  return (
    <>
      <OrganizationJsonLd />
      <HeroBanner settings={settings} />
      <FeaturedCollections collections={collections} />

      <HorizontalProductSection
        title="New Arrivals"
        subtitle="Latest additions to our wholesale catalogue"
        products={newArrivals}
        viewAllHref="/new-arrivals"
      />

      <HorizontalProductSection
        title="Trending Products"
        subtitle="Most popular among retail partners"
        products={trending}
        viewAllHref="/search?sort=popular"
        autoScroll
      />

      <HorizontalProductSection
        title="Festival Collection"
        subtitle="Celebrate with premium festive sarees"
        products={festival}
        viewAllHref="/categories/festival"
        bannerImage={festivalCol?.banner_url || undefined}
        bannerLink="/categories/festival"
      />

      <HorizontalProductSection
        title="Wedding Collection"
        subtitle="Bridal and wedding sarees for premium retail"
        products={wedding}
        viewAllHref="/categories/wedding"
        bannerImage={weddingCol?.banner_url || undefined}
        bannerLink="/categories/wedding"
      />

      <HorizontalProductSection
        title="Premium Collection"
        subtitle="High-margin premium sarees"
        products={premium}
        viewAllHref="/collections/premium-silk"
      />

      <HorizontalProductSection
        title="Recently Added"
        subtitle="Fresh stock added this week"
        products={recent.slice(0, 10)}
        viewAllHref="/search?sort=newest"
      />

      <WhyChooseUs />
      <CustomerReviews />
      <RecentlyViewedSection />
      <ContactSection settings={settings} />
    </>
  );
}
