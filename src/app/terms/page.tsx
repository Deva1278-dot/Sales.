import { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div className="section-padding">
      <div className="container-custom max-w-3xl">
        <h1 className="mb-6 font-display text-3xl font-bold text-white">Terms & Conditions</h1>
        <div className="space-y-4 text-silver-muted leading-relaxed">
          <p>By using {SITE_NAME}, you agree to these terms. All prices are wholesale prices subject to availability and MOQ requirements.</p>
          <p>Orders placed via WhatsApp are subject to confirmation. Dispatch timelines are displayed on each product page.</p>
          <p>Returns and exchanges are handled case-by-case for defective goods reported within 48 hours of delivery.</p>
        </div>
      </div>
    </div>
  );
}
