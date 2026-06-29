import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-r from-gold/10 via-card to-gold/5 p-10 text-center sm:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to Boost Your Profits?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-silver-muted">
              Join hundreds of retail partners ordering wholesale sarees from Devadharshan.
              Lower prices. Higher profit. Start today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/collections">Browse Collections</Link>
              </Button>
              <Button variant="whatsapp" size="lg" asChild>
                <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  WhatsApp Order
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
