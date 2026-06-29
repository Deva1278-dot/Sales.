import Link from "next/link";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { getSettings } from "@/lib/data";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default async function HelpPage() {
  const settings = await getSettings();

  const faqs = [
    { q: "How do I place a wholesale order?", a: "Browse products, select quantity and color, then click Order via WhatsApp. Our team will confirm your order." },
    { q: "What is MOQ?", a: "Minimum Order Quantity (MOQ) is the minimum number of pieces you must order per design. It is shown on each product page." },
    { q: "How long does dispatch take?", a: "Dispatch time varies by product and is shown on the product page. Most orders dispatch within 2–5 business days." },
    { q: "Can I return products?", a: "Please contact us on WhatsApp for return and exchange policies. Quality issues are handled on a case-by-case basis." },
  ];

  return (
    <div className="section-padding">
      <div className="container-custom max-w-3xl">
        <h1 className="mb-2 font-display text-3xl font-bold text-white">Help Center</h1>
        <p className="mb-10 text-silver-muted">Find answers or reach our support team</p>

        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="glass-card gold-border flex flex-col items-center gap-2 p-6 text-center hover:bg-gold/5">
            <MessageCircle className="h-8 w-8 text-[#25D366]" />
            <span className="font-medium text-white">WhatsApp</span>
          </a>
          <a href={`tel:${settings.phone}`} className="glass-card gold-border flex flex-col items-center gap-2 p-6 text-center hover:bg-gold/5">
            <Phone className="h-8 w-8 text-gold" />
            <span className="font-medium text-white">Call Us</span>
          </a>
          <a href={`mailto:${settings.email}`} className="glass-card gold-border flex flex-col items-center gap-2 p-6 text-center hover:bg-gold/5">
            <Mail className="h-8 w-8 text-gold" />
            <span className="font-medium text-white">Email</span>
          </a>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="glass-card gold-border p-6">
              <h3 className="font-semibold text-white">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-muted">{faq.a}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-silver-muted">
          Still need help? <Link href="/contact" className="text-gold hover:underline">Contact Us</Link>
        </p>
      </div>
    </div>
  );
}
