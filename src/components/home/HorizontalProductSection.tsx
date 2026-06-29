import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/products/ProductCard";
import { HorizontalSlider, HorizontalCard } from "@/components/products/HorizontalSlider";
import { Product } from "@/types";

interface HorizontalProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref: string;
  autoScroll?: boolean;
  bannerImage?: string;
  bannerLink?: string;
}

export function HorizontalProductSection({
  title,
  subtitle,
  products,
  viewAllHref,
  autoScroll = false,
  bannerImage,
  bannerLink,
}: HorizontalProductSectionProps) {
  if (!products.length) return null;

  const banner = bannerImage ? (
    <Link href={bannerLink || viewAllHref} className="mb-8 block overflow-hidden rounded-2xl gold-border">
      <div className="relative aspect-[21/6] w-full">
        <Image src={bannerImage} alt={title} fill className="object-cover object-center" sizes="100vw" quality={90} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
        </div>
      </div>
    </Link>
  ) : undefined;

  return (
    <HorizontalSlider title={title} subtitle={subtitle} viewAllHref={viewAllHref} autoScroll={autoScroll} banner={banner}>
      {products.map((product, i) => (
        <HorizontalCard key={product.id}>
          <ProductCard product={product} index={i} />
        </HorizontalCard>
      ))}
    </HorizontalSlider>
  );
}
