import { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-custom max-w-3xl">
        <h1 className="mb-2 font-display text-3xl font-bold text-white sm:text-4xl">About {SITE_NAME}</h1>
        <p className="mb-8 text-lg text-gold">{SITE_TAGLINE}</p>
        <div className="space-y-6 text-silver-muted leading-relaxed">
          <p>Devadharshan is a premium B2B wholesale saree brand built for retail shop owners across India. We connect retailers with high-quality saree collections at competitive wholesale prices that maximise profit margins.</p>
          <p>Our platform enables seamless ordering through WhatsApp, real-time stock visibility, and a curated catalogue spanning soft silk, wedding collections, festival specials, cotton, and daily wear.</p>
          <p>With over 500 designs and 1000+ retail partners, Devadharshan is committed to delivering lower prices and higher profits for every retailer we serve.</p>
          <Button asChild><Link href="/contact">Become a Retail Partner</Link></Button>
        </div>
      </div>
    </div>
  );
}
