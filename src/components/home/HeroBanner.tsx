"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WebsiteSettings } from "@/types";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function HeroBanner({ settings }: { settings: WebsiteSettings }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);

  return (
    <section className="relative min-h-[85vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={settings.hero_banner_image}
          alt={settings.hero_banner_title}
          fill
          priority
          quality={95}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
      </motion.div>

      <div className="container-custom relative flex min-h-[85vh] items-center section-padding">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
          <h1 className="font-display text-5xl font-bold text-white sm:text-6xl lg:text-7xl">
            <span className="text-gold-gradient">{settings.hero_banner_title}</span>
          </h1>
          <p className="mt-4 font-display text-xl text-gold sm:text-2xl">{settings.hero_banner_subtitle}</p>
          <p className="mt-6 max-w-lg text-lg text-silver">
            Premium wholesale sarees for retail shop owners. Browse collections, check stock, order via WhatsApp.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <Link href="/collections">Explore Collections <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
