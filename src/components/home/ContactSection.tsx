import { Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { WebsiteSettings } from "@/types";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { MAPS_URL } from "@/lib/constants";

export function ContactSection({ settings }: { settings: WebsiteSettings }) {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="glass-card gold-border overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <h2 className="font-display text-3xl font-bold text-white">Contact {settings.business_name}</h2>
              <p className="mt-4 text-silver-muted">Ready to start your wholesale order?</p>
              <div className="mt-8 space-y-4">
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-silver hover:text-gold">
                  <Phone className="h-5 w-5 text-gold" />{settings.phone}
                </a>
                <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-silver hover:text-gold">
                  <MessageCircle className="h-5 w-5 text-[#25D366]" />WhatsApp Us
                </a>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-silver hover:text-gold">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{settings.address}
                </a>
                <div className="flex items-center gap-3 text-silver">
                  <Clock className="h-5 w-5 text-gold" />{settings.business_hours}
                </div>
              </div>
            </div>
            <div className="flex min-h-[300px] items-center justify-center bg-card p-8 text-center">
              <div>
                <p className="font-display text-2xl font-bold text-white">{settings.address}</p>
                <p className="mt-3 text-silver-muted">{settings.business_hours}</p>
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
    </section>
  );
}
