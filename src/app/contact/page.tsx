import { Metadata } from "next";
import { Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { MAPS_URL, SITE_CONFIG } from "@/lib/constants";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Contact Us", description: "Contact Devadharshan for wholesale saree orders." };

export default function ContactPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-2 text-center font-display text-3xl font-bold text-white sm:text-4xl">Contact Us</h1>
        <p className="mb-10 text-center text-silver-muted">We&apos;re here to help with your wholesale orders</p>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {[
              { icon: Phone, title: "Phone", content: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone.replace(/\s/g,"")}` },
              { icon: MessageCircle, title: "WhatsApp", content: "Chat on WhatsApp", href: getGeneralWhatsAppUrl() },
              { icon: MapPin, title: "Address", content: SITE_CONFIG.address, href: MAPS_URL },
              { icon: Clock, title: "Business Hours", content: SITE_CONFIG.businessHours },
            ].map((item) => (
              <div key={item.title} className="glass-card gold-border flex gap-4 p-6">
                <item.icon className="h-6 w-6 shrink-0 text-gold" />
                <div>
                  <h2 className="font-semibold text-white">{item.title}</h2>
                  {item.href ? (
                    <a href={item.href} target={item.title === "WhatsApp" ? "_blank" : undefined} rel="noopener noreferrer" className="text-gold hover:underline">{item.content}</a>
                  ) : (
                    <p className="text-silver-muted">{item.content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="glass-card gold-border flex min-h-[400px] items-center justify-center p-8 text-center">
            <div>
              <p className="font-display text-2xl font-bold text-white">DevaDharshan whole sale saree</p>
              <p className="mt-3 text-silver-muted">Open our store location in Google Maps.</p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
              >
                Open Location
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
