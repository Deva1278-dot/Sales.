import { Shield, Truck, Award, TrendingUp } from "lucide-react";

const features = [
  { icon: Shield, title: "Premium Quality", description: "Handpicked fabrics with strict quality control on every piece." },
  { icon: Truck, title: "Fast Dispatch", description: "Most orders dispatched within 1–3 business days nationwide." },
  { icon: Award, title: "Lower Wholesale Prices", description: "Competitive B2B pricing designed for higher retailer margins." },
  { icon: TrendingUp, title: "Higher Profit", description: "Lower price, higher profit — our promise to every retail partner." },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Why Choose Devadharshan</h2>
          <p className="mt-3 text-silver-muted">Your trusted partner for wholesale saree sourcing</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="glass-card group p-6 text-center hover-glow transition-transform hover:-translate-y-1">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-black">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-semibold text-white">{f.title}</h3>
              <p className="text-sm leading-relaxed text-silver-muted">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
