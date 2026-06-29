import { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="section-padding">
      <div className="container-custom max-w-3xl">
        <h1 className="mb-6 font-display text-3xl font-bold text-white">Privacy Policy</h1>
        <div className="space-y-4 text-silver-muted leading-relaxed">
          <p>{SITE_NAME} respects your privacy. We collect only information necessary to process wholesale orders and improve our services.</p>
          <p>Information shared via WhatsApp or contact forms is used solely for order processing and customer support. We do not sell your data to third parties.</p>
          <p>For privacy enquiries, please contact us on WhatsApp or phone.</p>
        </div>
      </div>
    </div>
  );
}
