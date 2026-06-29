import Link from "next/link";
import { BarChart3, Users, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Package, value: "500+", label: "Designs" },
  { icon: Users, value: "1000+", label: "Retail Partners" },
  { icon: BarChart3, value: "40%", label: "Avg. Margin Boost" },
];

export function BusinessGrowthSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="glass-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Grow Your <span className="text-gold-gradient">Retail Business</span>
              </h2>
              <p className="mt-4 leading-relaxed text-silver-muted">
                Partner with Devadharshan and unlock premium saree collections at wholesale prices.
                Our retailers report higher margins, faster inventory turnover, and loyal customers.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <s.icon className="mx-auto mb-2 h-6 w-6 text-gold" />
                    <p className="text-2xl font-bold text-gold">{s.value}</p>
                    <p className="text-xs text-silver-muted">{s.label}</p>
                  </div>
                ))}
              </div>
              <Button className="mt-8" asChild>
                <Link href="/contact">
                  Become a Partner <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative min-h-[300px] bg-gradient-to-br from-gold/10 via-card to-black lg:min-h-0">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="font-display text-6xl font-bold text-gold/20">DH</p>
                  <p className="mt-2 text-sm tracking-widest text-gold uppercase">Wholesale Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
