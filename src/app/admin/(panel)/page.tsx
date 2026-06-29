import { Package, AlertTriangle, TrendingUp, Sparkles, ShoppingCart, Users, IndianRupee } from "lucide-react";
import { getDashboardAnalytics, getProducts } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  const [analytics, products] = await Promise.all([getDashboardAnalytics(), getProducts()]);
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 10);

  const cards = [
    { label: "Total Products", value: analytics.totalProducts, icon: Package, href: "/admin/products", color: "text-gold" },
    { label: "Low Stock", value: analytics.lowStock, icon: AlertTriangle, href: "/admin/products", color: "text-amber-400" },
    { label: "Pending Orders", value: analytics.pendingOrders, icon: ShoppingCart, href: "/admin/orders", color: "text-blue-400" },
    { label: "Customers", value: analytics.totalCustomers, icon: Users, href: "/admin/customers", color: "text-emerald-400" },
    { label: "New Arrivals", value: analytics.newArrivals, icon: Sparkles, href: "/new-arrivals", color: "text-purple-400" },
    { label: "Trending", value: analytics.trending, icon: TrendingUp, href: "/search?sort=popular", color: "text-pink-400" },
    { label: "Revenue (Est.)", value: formatPrice(analytics.totalRevenue), icon: IndianRupee, href: "/admin/orders", color: "text-gold" },
  ];

  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold text-white">Dashboard & Analytics</h1>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}>
            <Card className="hover-glow transition-transform hover:-translate-y-0.5">
              <CardContent className="flex items-center gap-4 p-6">
                <card.icon className={`h-8 w-8 ${card.color}`} />
                <div>
                  <p className="text-xl font-bold text-white">{card.value}</p>
                  <p className="text-sm text-silver-muted">{card.label}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <div className="border-b border-white/5 px-6 py-4"><h2 className="font-semibold text-white">Low Stock Alert</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/5 bg-black/50">
              <th className="px-6 py-3 text-left text-silver-muted">Product</th>
              <th className="px-6 py-3 text-left text-silver-muted">Price</th>
              <th className="px-6 py-3 text-left text-silver-muted">Stock</th>
              <th className="px-6 py-3 text-left text-silver-muted">Action</th>
            </tr></thead>
            <tbody>
              {lowStock.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-silver-muted">All products well stocked</td></tr>
              ) : lowStock.map((p) => (
                <tr key={p.id} className="border-b border-white/5">
                  <td className="px-6 py-4 text-white">{p.name}</td>
                  <td className="px-6 py-4">{formatPrice(p.price)}</td>
                  <td className="px-6 py-4"><span className="rounded-full bg-amber-500/20 px-2 py-1 text-xs text-amber-400">{p.stock} left</span></td>
                  <td className="px-6 py-4"><Link href={`/admin/products/${p.id}/edit`} className="text-gold hover:underline">Manage</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
